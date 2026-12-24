/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "HIGHFRAME",
  /** Default title. */
  title: "HIGHFRAME 하이프레임 | 비계 설치 · 견적 문의",
  /** Default description for search results and OG. */
  description:
    "서울, 경기, 인천 시스템비계와 강관비계, 이동식 틀비계, 내부 작업 발판, 가림막 설치와 해체. 건물의 폭과 깊이, 층수를 고르면 비계가 올라가고 설치 면적을 어림해 드려요.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
