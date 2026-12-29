import type { PostMeta } from "@/types/post";

const SITE_URL = "https://shion-blog.vercel.app";

export function WebsiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Seoyoung Park",
    url: SITE_URL,
    description: "흩어진 데이터를 모아 반복 업무를 자동화하고, 결과가 맞는지 끝까지 확인하는 개발자",
    author: {
      "@type": "Person",
      name: "박서영",
      url: SITE_URL,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function ArticleJsonLd({ post }: { post: PostMeta }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: "박서영",
      url: SITE_URL,
    },
    url: `${SITE_URL}/posts/${post.slug}`,
    keywords: post.tags,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function PersonJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "박서영",
    alternateName: "Seoyoung Park",
    url: SITE_URL,
    jobTitle: "프론트엔드 개발자",
    sameAs: ["https://github.com/shionpark"],
    knowsAbout: [
      "React",
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "AI Automation",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
