export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  seoDescription: string;
  accentLabel: string;
}

export interface AuthorSocialLink {
  label: string;
  url: string;
  platform: "linkedin" | "x" | "website" | "email";
}

export interface Author {
  slug: string;
  name: string;
  role: string;
  beat: string;
  location: string;
  experienceYears: number;
  avatar: string;
  bio: string;
  credentials: string[];
  socials: AuthorSocialLink[];
}

export interface ArticleSection {
  id: string;
  heading: string;
  level: 2 | 3;
  paragraphs: string[];
  bulletPoints?: string[];
  quote?: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  authorSlug: string;
  publishedAt: string;
  updatedAt: string;
  coverImage: string;
  coverAlt: string;
  tags: string[];
  featured: boolean;
  trendingScore: number;
  views: number;
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export interface AdSlotConfig {
  id: string;
  label: string;
  sponsorName: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaUrl: string;
  variant: "leaderboard" | "sidebar" | "in-article";
}

export interface TocItem {
  id: string;
  heading: string;
  level: 2 | 3;
}

export interface SearchArticlesParams {
  query?: string;
  category?: string;
  tag?: string;
  sort?: "terbaru" | "terpopuler";
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasPrev: boolean;
  hasNext: boolean;
}
