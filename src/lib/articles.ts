import { ARTICLES } from "@/data/articles";
import { AUTHORS } from "@/data/authors";
import { CATEGORIES } from "@/data/categories";
import type {
  Article,
  Author,
  Category,
  PaginatedResult,
  SearchArticlesParams,
  TocItem,
} from "@/data/types";

const WORDS_PER_MINUTE = 200;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function estimateReadingTimeMinutes(article: Article): number {
  const parts: string[] = [
    article.title,
    article.excerpt,
    ...article.keyTakeaways,
  ];
  for (const section of article.sections) {
    parts.push(section.heading, ...section.paragraphs);
    if (section.bulletPoints) {
      parts.push(...section.bulletPoints);
    }
    if (section.quote) {
      parts.push(section.quote);
    }
  }
  const wordCount = parts.join(" ").trim().split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

export function getTableOfContents(article: Article): TocItem[] {
  return article.sections.map((section) => ({
    id: section.id,
    heading: section.heading,
    level: section.level,
  }));
}

export function getAllCategories(): Category[] {
  return CATEGORIES;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export function getAllAuthors(): Author[] {
  return AUTHORS;
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find((author) => author.slug === slug);
}

export function getAllArticles(): Article[] {
  return [...ARTICLES].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getFeaturedArticles(): Article[] {
  return getAllArticles().filter((article) => article.featured);
}

export function getTrendingArticles(limit = 5): Article[] {
  return [...ARTICLES]
    .sort((a, b) => b.trendingScore - a.trendingScore || b.views - a.views)
    .slice(0, limit);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return getAllArticles().filter(
    (article) => article.categorySlug === categorySlug
  );
}

export function getArticlesByAuthor(authorSlug: string): Article[] {
  return getAllArticles().filter(
    (article) => article.authorSlug === authorSlug
  );
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const tagSet = new Set(article.tags.map((t) => t.toLowerCase()));
  return getAllArticles()
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => {
      let score = candidate.categorySlug === article.categorySlug ? 3 : 0;
      for (const tag of candidate.tags) {
        if (tagSet.has(tag.toLowerCase())) {
          score += 2;
        }
      }
      return { article: candidate, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        new Date(b.article.publishedAt).getTime() -
          new Date(a.article.publishedAt).getTime()
    )
    .slice(0, limit)
    .map((entry) => entry.article);
}

export function searchArticles(params: SearchArticlesParams): Article[] {
  const normalizedQuery = (params.query ?? "").trim().toLowerCase();
  const normalizedCategory = (params.category ?? "").trim().toLowerCase();
  const normalizedTag = (params.tag ?? "").trim().toLowerCase();
  const sort = params.sort === "terpopuler" ? "terpopuler" : "terbaru";

  const filtered = ARTICLES.filter((article) => {
    if (
      normalizedCategory &&
      normalizedCategory !== "semua" &&
      article.categorySlug !== normalizedCategory
    ) {
      return false;
    }

    if (
      normalizedTag &&
      !article.tags.some(
        (tag) =>
          tag.toLowerCase() === normalizedTag || slugify(tag) === normalizedTag
      )
    ) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      article.title,
      article.excerpt,
      article.tags.join(" "),
      ...article.sections.map((section) => section.heading),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  if (sort === "terpopuler") {
    return [...filtered].sort(
      (a, b) => b.views - a.views || b.trendingScore - a.trendingScore
    );
  }

  return [...filtered].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function paginateItems<T>(
  items: T[],
  requestedPage: number,
  pageSize = 6
): PaginatedResult<T> {
  const safeSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const safePage = Math.min(
    Math.max(1, Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 1),
    totalPages
  );
  const start = (safePage - 1) * safeSize;
  const end = start + safeSize;

  return {
    items: items.slice(start, end),
    page: safePage,
    pageSize: safeSize,
    totalItems,
    totalPages,
    hasPrev: safePage > 1,
    hasNext: safePage < totalPages,
  };
}

export function formatIndonesianDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatCompactViews(views: number): string {
  if (views >= 1000) {
    return `${(views / 1000).toFixed(1).replace(".", ",")} rb`;
  }
  return String(views);
}
