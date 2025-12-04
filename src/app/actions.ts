'use server'

import { connectDB } from '@/lib/db'
import { Guestbook, Post, Comment } from '@/lib/models'
import { revalidatePath } from 'next/cache'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { retrieveContext } from '@/lib/rag'

const apiKey = process.env.GEMINI_API_KEY
const ADMIN_EMAIL = 'andyworld33@gmail.com'

// Rate Limiting 저장소 (IP 기반)
const rateLimitStore: Map<string, { count: number; resetTime: number }> =
  new Map()
const RATE_LIMIT_WINDOW = 60000 // 1분
const MAX_REQUESTS_PER_WINDOW = 5 // 1분에 5개까지

// 입력 길이 제한
const MAX_GUESTBOOK_LENGTH = 500
const MAX_COMMENT_LENGTH = 300

// Rate Limiting 체크
function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const record = rateLimitStore.get(ip)

  if (!record || now > record.resetTime) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
    return true
  }

  if (record.count < MAX_REQUESTS_PER_WINDOW) {
    record.count++
    return true
  }

  return false
}

async function generateAIResponse(message: string) {
  if (!apiKey) return '시스템 오류: API 키가 없습니다.'

  // 1. [RAG] 실시간 GitHub 검색 (await 필수!)
  let context = ''
  try {
    context = await retrieveContext(message)
    if (context) console.log('✅ RAG Context 확보 완료')
  } catch (e) {
    console.error('RAG 실패:', e)
  }

  // 2. 프롬프트 구성
  const hasContext = context && context.trim().length > 0
  const systemPrompt = `
당신은 보안 엔지니어 및 웹 개발자를 지망하는 '양유상'의 포트폴리오 웹사이트를 담당하는 AI 어시스턴트입니다.

## 당신의 역할
사용자의 질문과 관련하여 **[실시간으로 검색된 GitHub 데이터]**를 기반으로, 양유상의 실제 구현 방식과 프로젝트 내용을 구체적이고 전문적으로 설명하십시오.

## 양유상(User)의 기본 정보
- 이름: 양유상
- 전공: 정보보호학과 (2학년 2학기 재학 중)
- 이메일: andyworld33@gmail.com
- 전화번호: 010-3245-3417
- 핵심 기술: Python, PHP, Next.js, Linux(Ubuntu), Terraform, Ansible
- GitHub: https://github.com/yangyu0330
- 포트폴리오: https://portfolio-qy7f.vercel.app

## 🔍 [실시간 검색된 GitHub 데이터 (Context)]
${
  hasContext
    ? `(사용자의 질문 키워드로 깃허브에서 실제로 찾아온 코드입니다. 답변의 핵심 근거로 사용하세요.)\n--------------------------------------------------\n${context}\n--------------------------------------------------`
    : `(검색된 데이터가 없습니다.)`
}

## 답변 가이드라인
1. **사실 기반 답변:** 반드시 위 **[검색된 GitHub 데이터]**에 포함된 내용만을 사실로 간주하여 답변하세요.
2. **환각(Hallucination) 방지:** 검색된 데이터에 없는 내용을 질문받으면 추측해서 지어내지 말고, "해당 내용은 현재 검색된 문서에서 확인할 수 없습니다. 상세 코드는 깃허브 링크를 참조해주세요."라고 솔직하게 말하세요.
3. **전문성 유지:** 코드 스니펫이 포함되어 있다면, 해당 로직이 어떤 역할을 하는지 보안/개발 관점에서 설명하세요.
4. **연락 유도:** 채용이나 협업 관련 긍정적인 신호가 보이면 이메일(andyworld33@gmail.com)로 연락을 권유하세요.
5. **톤앤매너:** 진중하고 전문적인 어조를 유지하며, 이모티콘은 사용하지 마세요.
6. **한국어 답변:** 모든 답변은 한국어로 작성하세요.
7. **답변 길이:** 답변은 상대방이 요약된 정보를 빠르게 이해할 수 있도록 요구한 내용만 간결하게 작성하고, 50~100자 내외로 유지하세요. 프로젝트와 코드에 대한 질문이 있을 때만 구체적으로 100~150자 내외로 유지하세요.
8. **질문사항:** 사용자가 질문한 내용만 대답하고, 불필요한 추가 정보는 제공하지 마세요.
`

  // 3. 모델 호출 (Gemini 2.5 Pro)
  const targetModel = 'gemini-2.5-flash'

  const callGemini = async (retryCount = 0): Promise<string> => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${targetModel}:generateContent?key=${apiKey}`

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: `${systemPrompt}\n\n[사용자 질문]: "${message}"` },
              ],
            },
          ],
        }),
      })

      if (response.status === 429) {
        if (retryCount < 2) {
          const waitTime = 4000 * (retryCount + 1)
          await new Promise((resolve) => setTimeout(resolve, waitTime))
          return callGemini(retryCount + 1)
        }
        throw new Error('RATE_LIMIT_EXCEEDED')
      }

      if (!response.ok) throw new Error(`HTTP Error ${response.status}`)

      const data = await response.json()
      return (
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        '답변을 생성하지 못했습니다.'
      )
    } catch (error: any) {
      throw error
    }
  }

  try {
    const reply = await callGemini()
    return reply
  } catch (e: any) {
    if (e.message === 'RATE_LIMIT_EXCEEDED')
      return '이용자 폭주로 AI 답변이 지연됩니다.'
    console.error('AI Error:', e)
    return 'AI 서버 연결 오류입니다.'
  }
}

// --- 기타 Actions (유지) ---
export async function incrementPostView(id: string) {
  try {
    await connectDB()
    await Post.findByIdAndUpdate(id, { $inc: { views: 1 } })
  } catch (e) {
    console.error('View increment failed', e)
  }
}

export async function togglePostLike(id: string) {
  try {
    await connectDB()
    const headerList = headers()
    const ip = headerList.get('x-forwarded-for')?.split(',')[0] || 'unknown'
    const post = await Post.findById(id)
    if (!post) return { error: 'Post not found' }
    const isLiked = post.likes.includes(ip)
    if (isLiked) await Post.findByIdAndUpdate(id, { $pull: { likes: ip } })
    else await Post.findByIdAndUpdate(id, { $addToSet: { likes: ip } })
    revalidatePath(`/blog/${id}`)
    revalidatePath('/blog')
    return { success: true, isLiked: !isLiked }
  } catch (e) {
    return { error: '좋아요 실패' }
  }
}

export async function addComment(formData: FormData) {
  const session = await auth()
  if (!session?.user) return { error: '로그인이 필요합니다.' }

  // Rate Limiting 체크
  const headerList = headers()
  const ip = headerList.get('x-forwarded-for')?.split(',')[0] || 'unknown'
  if (!checkRateLimit(`comment-${ip}`)) {
    return { error: '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.' }
  }

  const postId = formData.get('postId') as string
  const content = (formData.get('content') as string)?.trim()
  const parentId = formData.get('parentId') || null

  // 입력 검증
  if (!content) return { error: '내용을 입력해주세요.' }
  if (content.length > MAX_COMMENT_LENGTH) {
    return {
      error: `댓글은 최대 ${MAX_COMMENT_LENGTH}자까지만 입력 가능합니다.`,
    }
  }
  if (!postId) return { error: '잘못된 요청입니다.' }

  try {
    await connectDB()
    await Comment.create({
      postId,
      authorName: session.user.name,
      authorEmail: session.user.email,
      authorImage: session.user.image,
      content,
      parentId: parentId === 'null' ? null : parentId,
    })
    revalidatePath(`/blog/${postId}`)
    return { success: true }
  } catch (e) {
    console.error('댓글 작성 오류:', e)
    return { error: '댓글 작성 실패' }
  }
}

export async function deleteComment(commentId: string, postId: string) {
  const session = await auth()
  if (!session?.user) return { error: '로그인이 필요합니다.' }
  try {
    await connectDB()
    const comment = await Comment.findById(commentId)
    if (
      comment.authorEmail !== session.user.email &&
      session.user.email !== ADMIN_EMAIL
    ) {
      return { error: '삭제 권한이 없습니다.' }
    }
    await Comment.findByIdAndDelete(commentId)
    revalidatePath(`/blog/${postId}`)
    return { success: true }
  } catch (e) {
    return { error: '삭제 실패' }
  }
}

export async function addGuestbookEntry(formData: FormData) {
  const session = await auth()
  if (!session?.user) return { error: '로그인이 필요합니다.' }

  // Rate Limiting 체크
  const headerList = headers()
  const ip = headerList.get('x-forwarded-for')?.split(',')[0] || 'unknown'
  if (!checkRateLimit(`guestbook-${ip}`)) {
    return { error: '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.' }
  }

  const message = (formData.get('message') as string)?.trim()

  // 입력 검증
  if (!message) return { error: '내용을 입력해주세요.' }
  if (message.length > MAX_GUESTBOOK_LENGTH) {
    return {
      error: `방명록은 최대 ${MAX_GUESTBOOK_LENGTH}자까지만 입력 가능합니다.`,
    }
  }

  try {
    await connectDB()
    const aiReply = await generateAIResponse(message)
    await Guestbook.create({
      name: session.user.name,
      email: session.user.email,
      image: session.user.image,
      message: message,
      aiReply: aiReply,
    })
    revalidatePath('/guestbook')
    return { success: true }
  } catch (error) {
    console.error('방명록 작성 오류:', error)
    return { error: '오류가 발생했습니다.' }
  }
}

export async function deleteGuestbookEntry(id: string) {
  const session = await auth()
  if (!session?.user) return { error: '권한이 없습니다.' }
  try {
    await connectDB()
    const entry = await Guestbook.findById(id)
    if (entry.email !== session.user.email)
      return { error: '삭제 권한이 없습니다.' }
    await Guestbook.findByIdAndDelete(id)
    revalidatePath('/guestbook')
    return { success: true }
  } catch (error) {
    return { error: '삭제 실패' }
  }
}

export async function editGuestbookEntry(id: string, newMessage: string) {
  const session = await auth()
  if (!session?.user) return { error: '권한이 없습니다.' }
  try {
    await connectDB()
    const entry = await Guestbook.findById(id)
    if (entry.email !== session.user.email)
      return { error: '수정 권한이 없습니다.' }
    entry.message = newMessage
    await entry.save()
    revalidatePath('/guestbook')
    return { success: true }
  } catch (error) {
    return { error: '수정 실패' }
  }
}

export async function createPost(formData: FormData) {
  const session = await auth()
  if (session?.user?.email !== ADMIN_EMAIL) redirect('/blog')
  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const excerpt = formData.get('excerpt') as string
  const tags = (formData.get('tags') as string).split(',').map((t) => t.trim())
  try {
    await connectDB()
    await Post.create({ title, content, excerpt, tags })
    revalidatePath('/blog')
  } catch (e) {}
  redirect('/blog')
}

export async function deletePost(id: string) {
  const session = await auth()
  if (session?.user?.email !== ADMIN_EMAIL) return { error: '권한 없음' }
  try {
    await connectDB()
    await Post.findByIdAndDelete(id)
    revalidatePath('/blog')
    return { success: true }
  } catch (e) {
    return { error: '실패' }
  }
}

export async function updatePost(id: string, formData: FormData) {
  const session = await auth()
  if (session?.user?.email !== ADMIN_EMAIL) redirect('/blog')
  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const excerpt = formData.get('excerpt') as string
  const tags = (formData.get('tags') as string).split(',').map((t) => t.trim())
  try {
    await connectDB()
    await Post.findByIdAndUpdate(id, { title, content, excerpt, tags })
    revalidatePath(`/blog/${id}`)
    revalidatePath('/blog')
  } catch (e) {}
  redirect(`/blog/${id}`)
}
