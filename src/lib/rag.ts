const GITHUB_TOKEN = process.env.GITHUB_ACCESS_TOKEN
const USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'yangyu0330'

const headers: any = {
  Accept: 'application/vnd.github.v3+json',
}
if (GITHUB_TOKEN) {
  headers['Authorization'] = `token ${GITHUB_TOKEN}`
}

// 캐시 (메모리에 저장, 서버 재시작 시 초기화)
let cachedProjectNames: string[] = []
let cacheTimestamp: number = 0
const CACHE_DURATION = 3600000 // 1시간 (밀리초)

// 0️⃣ GitHub에서 사용자의 모든 저장소명 동적으로 가져오기
async function fetchUserRepositories(): Promise<string[]> {
  try {
    // 캐시 확인 (1시간 이내면 캐시 사용)
    if (
      cachedProjectNames.length > 0 &&
      Date.now() - cacheTimestamp < CACHE_DURATION
    ) {
      console.log('📦 캐시된 프로젝트명 사용')
      return cachedProjectNames
    }

    console.log('🔄 GitHub에서 프로젝트명 새로고침...')
    const url = `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`
    const res = await fetch(url, { headers })

    if (!res.ok) {
      console.error(`Failed to fetch repositories: ${res.status}`)
      return cachedProjectNames // 실패 시 기존 캐시 반환
    }

    const data = await res.json()
    cachedProjectNames = data.map((repo: any) => repo.name)
    cacheTimestamp = Date.now()

    console.log(
      `✅ ${
        cachedProjectNames.length
      }개 프로젝트 로드: ${cachedProjectNames.join(', ')}`
    )
    return cachedProjectNames
  } catch (error) {
    console.error('Repository fetch error:', error)
    return cachedProjectNames
  }
}

// 1️⃣ 저장소 검색 (프로젝트명 기반)
async function searchRepository(query: string): Promise<any> {
  try {
    const repoSearchUrl = `https://api.github.com/search/repositories?q=${encodeURIComponent(
      query
    )}+user:${USERNAME}&per_page=3&sort=stars&order=desc`
    const res = await fetch(repoSearchUrl, { headers })

    if (!res.ok) {
      console.error(`Repository Search Error: ${res.status}`)
      return null
    }

    const data = await res.json()
    if (data.items && data.items.length > 0) {
      console.log(`✅ 저장소 발견: ${data.items[0].name}`)
      return data.items[0]
    }
    return null
  } catch (error) {
    console.error('Repository search error:', error)
    return null
  }
}

// 2️⃣ 저장소의 주요 파일 가져오기 (README, package.json, main 파일 등)
async function fetchRepoContent(owner: string, repo: string): Promise<string> {
  const filesToFetch = [
    'README.md',
    'README',
    'package.json',
    'index.js',
    'index.ts',
    'main.py',
    'app.py',
  ]
  const results: string[] = []

  for (const file of filesToFetch) {
    try {
      const contentUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${file}`
      const res = await fetch(contentUrl, { headers })

      if (!res.ok) continue

      const data = await res.json()
      if (!data.content) continue

      const content = Buffer.from(data.content, 'base64').toString('utf-8')
      const truncated =
        content.length > 1200
          ? content.substring(0, 1200) + '\n...(생략됨)'
          : content

      results.push(`
📄 파일: ${file}
\`\`\`
${truncated}
\`\`\`
      `)

      if (results.length >= 2) break // 2개 파일만 가져오기
    } catch (e) {
      continue
    }
  }

  return results.join('\n')
}

// 3️⃣ 코드 검색 (기존 방식 - 저장소 검색이 실패했을 때 폴백)
async function searchCode(keywords: string): Promise<string> {
  try {
    const searchUrl = `https://api.github.com/search/code?q=${encodeURIComponent(
      keywords
    )}+user:${USERNAME}&per_page=2`
    const searchRes = await fetch(searchUrl, { headers })

    if (searchRes.status === 403 || searchRes.status === 429) {
      console.warn('⚠️ GitHub API Rate Limit')
      return ''
    }

    if (!searchRes.ok) {
      console.error(`Code Search Error: ${searchRes.status}`)
      return ''
    }

    const searchData = await searchRes.json()
    if (!searchData.items || searchData.items.length === 0) {
      return ''
    }

    const contextPromises = searchData.items
      .slice(0, 2)
      .map(async (item: any) => {
        try {
          const contentRes = await fetch(item.url, { headers })
          const contentData = await contentRes.json()
          const content = Buffer.from(contentData.content, 'base64').toString(
            'utf-8'
          )
          const truncatedContent =
            content.length > 1500
              ? content.substring(0, 1500) + '\n...(생략됨)'
              : content

          return `
📄 검색 결과: ${item.name}
📍 경로: ${item.path}
🏠 저장소: ${item.repository.name}
\`\`\`
${truncatedContent}
\`\`\`
        `
        } catch (e) {
          return ''
        }
      })

    const results = await Promise.all(contextPromises)
    return results.filter((r) => r).join('\n')
  } catch (error) {
    console.error('Code search error:', error)
    return ''
  }
}

// 프로젝트 관련 키워드 검사
function isProjectRelatedQuestion(message: string): boolean {
  // 프로젝트 관련 키워드
  const projectKeywords = [
    '프로젝트',
    '기술',
    '구현',
    '어떻게',
    '어떤',
    '사용한',
    '코드',
    '기능',
    'repository',
    'repo',
    'code',
    'project',
    'tech',
    'skill',
  ]

  const lowerMessage = message.toLowerCase()
  return projectKeywords.some((keyword) => lowerMessage.includes(keyword))
}

// 메인 RAG 함수
export async function retrieveContext(message: string): Promise<string> {
  // 1. 프로젝트 관련 질문인지 확인
  const isProjectQuestion = isProjectRelatedQuestion(message)

  if (!isProjectQuestion) {
    console.log('ℹ️ 프로젝트 관련 질문이 아님 - GitHub 검색 스킵')
    return ''
  }

  // 2. GitHub에서 실시간 프로젝트명 가져오기 (캐시됨)
  const projectNames = await fetchUserRepositories()

  // 3. 사용자 입력에서 프로젝트명 추출
  let detectedProject: string | null = null
  for (const project of projectNames) {
    if (message.toLowerCase().includes(project.toLowerCase())) {
      detectedProject = project
      console.log(`✨ 프로젝트 감지: ${project}`)
      break
    }
  }

  // 4. 검색어 추출 (프로젝트명이 없으면 일반 키워드로)
  const keywords = message
    .split(' ')
    .filter((word) => word.length > 1)
    .join('+')

  if (!keywords && !detectedProject) return ''

  console.log(
    `🔍 GitHub 검색 시작${
      detectedProject
        ? `: 프로젝트명 "${detectedProject}"`
        : `: 키워드 "${keywords}"`
    }`
  )

  try {
    // 5. 프로젝트명이 감지되었으면 직접 검색
    if (detectedProject) {
      const repo = await searchRepository(detectedProject)

      if (repo) {
        console.log(`📦 저장소 발견: ${repo.full_name}`)
        const repoContent = await fetchRepoContent(repo.owner.login, repo.name)

        if (repoContent) {
          return `
🔗 [GitHub 저장소]
📦 저장소명: ${repo.name}
📝 설명: ${repo.description || '설명 없음'}
🌐 URL: ${repo.html_url}
⭐ Stars: ${repo.stargazers_count}

${repoContent}
        `
        }
      }
    }

    // 6. 프로젝트 검색 실패 또는 프로젝트명이 없으면 일반 키워드로 검색
    if (!detectedProject || !keywords) {
      console.log(
        `⚠️ ${
          detectedProject ? '저장소' : '프로젝트'
        } 검색 실패, 코드 검색으로 전환...`
      )
    }

    const codeResult = await searchCode(keywords)

    if (codeResult) {
      return `[GitHub 코드 검색 결과]\n${codeResult}`
    }

    // 7. 모든 검색 실패 시
    console.log('❌ GitHub에서 관련 코드를 찾을 수 없습니다.')
    return ''
  } catch (error) {
    console.error('RAG System Error:', error)
    return ''
  }
}

// 방명록에서 사용할 수 있도록 프로젝트 목록 내보내기
export async function getProjectsList(): Promise<string[]> {
  return await fetchUserRepositories()
}
