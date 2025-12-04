export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string; 
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "hello-world",
    title: "포트폴리오 사이트를 만들며 배운 것들",
    date: "2025-12-01",
    excerpt: "Next.js와 Gemini AI를 연동하여 나만의 포트폴리오를 제작한 과정과 트러블 슈팅 기록입니다.",
    tags: ["Next.js", "Retrospect", "AI"],
    content: `
안녕하세요! 신입 개발자 양유상입니다.

이번에 Next.js와 Google Gemini API를 활용하여 저만의 포트폴리오 사이트를 새롭게 단장했습니다.
단순히 정보를 보여주는 정적인 사이트가 아니라, 방문자와 상호작용할 수 있는 '살아있는' 공간을 만들고 싶었습니다.

### 🛠️ 주요 기능 구현 과정

1. **AI 방명록**: 방문자가 글을 남기면 Gemini 3.0 모델이 자동으로 답글을 달아줍니다. 초기에는 API Rate Limit 문제로 고생했지만, 재시도 로직을 구현하여 해결했습니다.
2. **다크 모드**: Tailwind CSS를 활용해 시스템 설정에 맞는 테마를 제공합니다.
3. **반응형 디자인**: 모바일에서도 완벽하게 동작하도록 신경 썼습니다.

### 🚀 앞으로의 계획

이 블로그 공간을 통해 제가 학습한 내용(TIL)과 프로젝트 회고를 꾸준히 남길 예정입니다.
지켜봐 주세요!
    `
  },
];