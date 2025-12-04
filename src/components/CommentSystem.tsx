'use client'
import { useState } from 'react'
import { addComment, deleteComment } from '@/app/actions'
import { FiMessageSquare, FiTrash2, FiUser } from 'react-icons/fi'

const MAX_COMMENT_LENGTH = 300 // 댓글 최대 300자

interface Comment {
  _id: string
  postId: string
  authorName: string
  authorEmail: string
  authorImage: string
  content: string
  parentId: string | null
  createdAt: string
  children?: Comment[]
}

function buildCommentTree(comments: Comment[]) {
  const commentMap: { [key: string]: Comment } = {}
  const roots: Comment[] = []
  comments.forEach((c) => {
    commentMap[c._id] = { ...c, children: [] }
  })
  comments.forEach((c) => {
    if (c.parentId && commentMap[c.parentId]) {
      commentMap[c.parentId].children!.push(commentMap[c._id])
    } else {
      roots.push(commentMap[c._id])
    }
  })
  return roots
}

function CommentItem({
  comment,
  postId,
  currentUserEmail,
}: {
  comment: Comment
  postId: string
  currentUserEmail?: string | null
}) {
  const [isReplying, setIsReplying] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [lastSubmitTime, setLastSubmitTime] = useState(0)
  const isAuthor =
    currentUserEmail === comment.authorEmail ||
    currentUserEmail === 'andyworld33@gmail.com'

  const handleReplySubmit = async (formData: FormData) => {
    // Rate Limiting (최소 1.5초 간격)
    const now = Date.now()
    if (now - lastSubmitTime < 1500) {
      alert('너무 빨리 제출했습니다. 잠시 후 다시 시도해주세요.')
      return
    }
    setLastSubmitTime(now)

    const content = formData.get('content') as string
    if (!content || content.trim().length === 0) {
      alert('내용을 입력해주세요.')
      return
    }
    if (content.length > MAX_COMMENT_LENGTH) {
      alert(`최대 ${MAX_COMMENT_LENGTH}자까지만 입력 가능합니다.`)
      return
    }

    await addComment(formData)
    setIsReplying(false)
    setReplyText('')
  }

  return (
    <div className="flex gap-3 mb-4">
      <div className="flex-shrink-0 mt-1">
        {comment.authorImage ? (
          <img
            src={comment.authorImage}
            alt={comment.authorName}
            className="w-8 h-8 rounded-full"
          />
        ) : (
          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
            <FiUser />
          </div>
        )}
      </div>
      <div className="flex-1">
        <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-4 border border-slate-200 dark:border-slate-600">
          <div className="flex justify-between items-start mb-2">
            <div>
              <span className="font-semibold text-sm mr-2 text-slate-900 dark:text-white">
                {comment.authorName}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>
            {isAuthor && (
              <button
                onClick={async () => {
                  if (confirm('댓글을 삭제하시겠습니까?'))
                    await deleteComment(comment._id, postId)
                }}
                className="text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition"
              >
                <FiTrash2 size={12} />
              </button>
            )}
          </div>
          <p className="text-slate-700 dark:text-slate-300 text-sm whitespace-pre-wrap">
            {comment.content}
          </p>
        </div>
        <div className="mt-1 ml-1">
          <button
            onClick={() => setIsReplying(!isReplying)}
            className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition flex items-center gap-1"
          >
            <FiMessageSquare size={10} /> 답글 달기
          </button>
        </div>
        {isReplying && (
          <div className="mt-3 ml-2 border-l-2 border-slate-300 dark:border-slate-600 pl-3">
            <form action={handleReplySubmit} className="flex flex-col gap-2">
              <input type="hidden" name="postId" value={postId} />
              <input type="hidden" name="parentId" value={comment._id} />
              <textarea
                name="content"
                placeholder="답글을 입력하세요..."
                maxLength={MAX_COMMENT_LENGTH}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="text-sm p-2 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 w-full resize-none focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500"
                rows={2}
                required
              />
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {replyText.length} / {MAX_COMMENT_LENGTH}자
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="text-xs bg-slate-900 text-white px-3 py-1 rounded hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition"
                >
                  등록
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsReplying(false)
                    setReplyText('')
                  }}
                  className="text-xs bg-slate-300 text-slate-700 px-3 py-1 rounded hover:bg-slate-400 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 transition"
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        )}
        {comment.children && comment.children.length > 0 && (
          <div className="mt-4 ml-4 pl-4 border-l-2 border-slate-300 dark:border-slate-700">
            {comment.children.map((child) => (
              <CommentItem
                key={child._id}
                comment={child}
                postId={postId}
                currentUserEmail={currentUserEmail}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function CommentSystem({
  postId,
  comments,
  currentUserEmail,
}: {
  postId: string
  comments: any[]
  currentUserEmail?: string | null
}) {
  const commentTree = buildCommentTree(comments)
  const [mainCommentText, setMainCommentText] = useState('')
  const [lastSubmitTime, setLastSubmitTime] = useState(0)

  const handleMainCommentSubmit = async (formData: FormData) => {
    // Rate Limiting
    const now = Date.now()
    if (now - lastSubmitTime < 2000) {
      alert('너무 빨리 제출했습니다. 2초 후에 다시 시도해주세요.')
      return
    }
    setLastSubmitTime(now)

    const content = formData.get('content') as string
    if (!content || content.trim().length === 0) {
      alert('내용을 입력해주세요.')
      return
    }
    if (content.length > MAX_COMMENT_LENGTH) {
      alert(`최대 ${MAX_COMMENT_LENGTH}자까지만 입력 가능합니다.`)
      return
    }

    await addComment(formData)
    setMainCommentText('')
  }

  return (
    <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-700">
      <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
        <FiMessageSquare /> 댓글{' '}
        <span className="text-slate-600 dark:text-slate-400">
          {comments.length}
        </span>
      </h3>
      <div className="mb-10 flex gap-3">
        <div className="flex-1">
          {currentUserEmail ? (
            <form
              action={handleMainCommentSubmit}
              className="flex flex-col gap-2"
            >
              <input type="hidden" name="postId" value={postId} />
              <textarea
                name="content"
                placeholder="댓글을 남겨주세요..."
                maxLength={MAX_COMMENT_LENGTH}
                value={mainCommentText}
                onChange={(e) => setMainCommentText(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500 outline-none resize-none"
                rows={3}
                required
              />
              <div className="flex justify-between items-center">
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {mainCommentText.length} / {MAX_COMMENT_LENGTH}자
                </div>
                <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition">
                  댓글 등록
                </button>
              </div>
            </form>
          ) : (
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-center text-sm text-slate-600 dark:text-slate-400">
              댓글을 작성하려면 로그인이 필요합니다.
            </div>
          )}
        </div>
      </div>
      <div className="space-y-6">
        {commentTree.map((comment) => (
          <CommentItem
            key={comment._id}
            comment={comment}
            postId={postId}
            currentUserEmail={currentUserEmail}
          />
        ))}
        {comments.length === 0 && (
          <p className="text-center text-slate-600 dark:text-slate-400 py-4">
            첫 번째 댓글을 남겨보세요!
          </p>
        )}
      </div>
    </div>
  )
}
