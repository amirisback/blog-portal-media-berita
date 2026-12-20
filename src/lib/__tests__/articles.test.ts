import { describe, it, expect } from "vitest";
import {
  slugify,
  estimateReadingTimeMinutes,
  getTableOfContents,
  getAllArticles,
  getAllCategories,
  getAllAuthors,
  getArticleBySlug,
  getRelatedArticles,
  searchArticles,
  paginateItems,
} from "../articles";

describe("Articles helpers & search engine", () => {
  it("should contain 12 articles across 4 categories and 3 authors", () => {
    expect(getAllArticles().length).toBe(12);
    expect(getAllCategories().length).toBe(4);
    expect(getAllAuthors().length).toBe(3);
  });

  it("should slugify headings cleanly", () => {
    expect(slugify("Strategi & Ekspansi Kopi Lokal!")).toBe(
      "strategi-ekspansi-kopi-lokal"
    );
    expect(slugify("Core Web Vitals 2026")).toBe("core-web-vitals-2026");
  });

  it("should estimate positive reading time in minutes", () => {
    const first = getAllArticles()[0];
    expect(first).toBeDefined();
    if (!first) return;
    const mins = estimateReadingTimeMinutes(first);
    expect(mins).toBeGreaterThanOrEqual(2);
    expect(mins).toBeLessThanOrEqual(15);
  });

  it("should build table of contents matching article sections", () => {
    const article = getArticleBySlug("umkm-kopi-lokal-ekspor");
    expect(article).toBeDefined();
    if (!article) return;
    const toc = getTableOfContents(article);
    expect(toc.length).toBe(article.sections.length);
    expect(toc[0]?.id).toBe(article.sections[0]?.id);
  });

  it("should search by keyword, filter by category, and sort by popularity", () => {
    const kopiResults = searchArticles({ query: "kopi" });
    expect(kopiResults.length).toBe(1);
    expect(kopiResults[0]?.slug).toBe("umkm-kopi-lokal-ekspor");

    const techResults = searchArticles({ category: "teknologi-terapan" });
    expect(techResults.length).toBe(3);
    expect(
      techResults.every((a) => a.categorySlug === "teknologi-terapan")
    ).toBe(true);

    const popular = searchArticles({ sort: "terpopuler" });
    expect(popular[0]!.views).toBeGreaterThanOrEqual(popular[1]!.views);
  });

  it("should paginate items and clamp out-of-range pages", () => {
    const articles = getAllArticles();
    const page1 = paginateItems(articles, 1, 6);
    expect(page1.items.length).toBe(6);
    expect(page1.totalPages).toBe(2);
    expect(page1.hasPrev).toBe(false);
    expect(page1.hasNext).toBe(true);

    const clamped = paginateItems(articles, 99, 6);
    expect(clamped.page).toBe(2);
    expect(clamped.hasNext).toBe(false);
  });

  it("should exclude the current article from related articles", () => {
    const article = getArticleBySlug("umkm-kopi-lokal-ekspor");
    expect(article).toBeDefined();
    if (!article) return;
    const related = getRelatedArticles(article, 3);
    expect(related.length).toBe(3);
    expect(related.some((a) => a.slug === article.slug)).toBe(false);
  });
});
