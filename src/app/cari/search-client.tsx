"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { Article, Author, Category } from "@/data/types";
import { POPULAR_TAGS } from "@/data/categories";
import {
  estimateReadingTimeMinutes,
  formatIndonesianDate,
  searchArticles,
  slugify,
} from "@/lib/articles";
import { ClockIcon, SearchIcon } from "@/app/_components/icons";

interface SearchCopy {
  inputLabel: string;
  inputPlaceholder: string;
  categoryFilterLabel: string;
  sortLabel: string;
  sortLatest: string;
  sortPopular: string;
  resultCount: string;
  emptyTitle: string;
  emptyDescription: string;
  resetFilter: string;
  activeTag: string;
  allCategories: string;
  minutesRead: string;
  popularTags: string;
}

interface SearchClientProps {
  articles: Article[];
  categories: Category[];
  authors: Author[];
  initialQuery: string;
  initialCategory: string;
  initialTag: string;
  initialSort: "terbaru" | "terpopuler";
  copy: SearchCopy;
}

export function SearchClient({
  categories,
  authors,
  initialQuery,
  initialCategory,
  initialTag,
  initialSort,
  copy,
}: SearchClientProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory || "semua");
  const [tag, setTag] = useState(initialTag);
  const [sort, setSort] = useState<"terbaru" | "terpopuler">(initialSort);

  const authorMap = useMemo(
    () => new Map(authors.map((a) => [a.slug, a])),
    [authors]
  );
  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c])),
    [categories]
  );

  // Sync filters to URL searchParams
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category && category !== "semua") params.set("kategori", category);
    if (tag.trim()) params.set("tag", tag.trim());
    if (sort === "terpopuler") params.set("urut", "terpopuler");
    const qs = params.toString();
    router.replace(qs ? `/cari?${qs}` : "/cari", { scroll: false });
  }, [query, category, tag, sort, router]);

  const results = useMemo(
    () =>
      searchArticles({
        query,
        category,
        tag,
        sort,
      }),
    [query, category, tag, sort]
  );

  function handleReset() {
    setQuery("");
    setCategory("semua");
    setTag("");
    setSort("terbaru");
  }

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="space-y-5 rounded-md border border-border bg-card p-5 sm:p-6">
        <div className="grid gap-4 md:grid-cols-[1fr_200px]">
          <div className="space-y-1.5">
            <label
              htmlFor="search-keyword"
              className="block font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
            >
              {copy.inputLabel}
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="search-keyword"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.inputPlaceholder}
                className="h-11 w-full rounded-md border border-input bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="search-sort"
              className="block font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
            >
              {copy.sortLabel}
            </label>
            <select
              id="search-sort"
              value={sort}
              onChange={(e) =>
                setSort(
                  e.target.value === "terpopuler" ? "terpopuler" : "terbaru"
                )
              }
              className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
            >
              <option value="terbaru">{copy.sortLatest}</option>
              <option value="terpopuler">{copy.sortPopular}</option>
            </select>
          </div>
        </div>

        {/* Category filter pills */}
        <div className="space-y-2">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            {copy.categoryFilterLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("semua")}
              className={`inline-flex h-9 cursor-pointer items-center rounded-sm border px-3.5 text-xs font-semibold transition-colors ${
                category === "semua"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {copy.allCategories}
            </button>
            {categories.map((item) => {
              const isActive = category === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setCategory(item.slug)}
                  className={`inline-flex h-9 cursor-pointer items-center rounded-sm border px-3.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Popular tags quick filter */}
        <div className="space-y-2 border-t border-border pt-4">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            {copy.popularTags}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_TAGS.map((item) => {
              const itemSlug = slugify(item);
              const isActive = tag === itemSlug;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTag(isActive ? "" : itemSlug)}
                  className={`inline-flex cursor-pointer items-center rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-primary bg-accent text-primary"
                      : "border-border bg-secondary/60 text-muted-foreground hover:border-primary hover:text-foreground"
                  }`}
                >
                  #{item}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Result meta bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <p className="font-mono text-xs font-medium text-muted-foreground">
          {copy.resultCount.replace("{count}", String(results.length))}
        </p>

        {(query || category !== "semua" || tag || sort !== "terbaru") && (
          <div className="flex items-center gap-3">
            {tag && (
              <span className="rounded-sm bg-accent px-2 py-0.5 font-mono text-[11px] font-semibold text-primary">
                {copy.activeTag} #{tag}
              </span>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer font-mono text-xs font-semibold text-primary hover:underline"
            >
              {copy.resetFilter}
            </button>
          </div>
        )}
      </div>

      {/* Results Grid */}
      {results.length === 0 ? (
        <div className="rounded-md border border-border bg-card px-6 py-14 text-center">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            {copy.emptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            {copy.emptyDescription}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {copy.resetFilter}
          </button>
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((article) => {
            const cat = categoryMap.get(article.categorySlug);
            const author = authorMap.get(article.authorSlug);
            const readMinutes = estimateReadingTimeMinutes(article);
            return (
              <article
                key={article.slug}
                className="group flex h-full flex-col border-b border-border pb-6"
              >
                <Link
                  href={`/artikel/${article.slug}`}
                  className="relative mb-4 block aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted"
                >
                  <Image
                    src={article.coverImage}
                    alt={article.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                    {cat && (
                      <Link
                        href={`/kategori/${cat.slug}`}
                        className="font-mono font-semibold tracking-wider text-primary uppercase hover:underline"
                      >
                        {cat.shortName}
                      </Link>
                    )}
                    <span className="text-border" aria-hidden="true">
                      •
                    </span>
                    <time
                      dateTime={article.publishedAt}
                      className="font-mono text-muted-foreground"
                    >
                      {formatIndonesianDate(article.publishedAt)}
                    </time>
                  </div>
                  <h2 className="font-serif text-xl font-semibold leading-snug text-foreground">
                    <Link
                      href={`/artikel/${article.slug}`}
                      className="transition-colors group-hover:text-primary"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-xs text-muted-foreground">
                    {author ? (
                      <Link
                        href={`/penulis/${author.slug}`}
                        className="font-medium text-foreground hover:text-primary"
                      >
                        {author.name}
                      </Link>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                      <ClockIcon className="h-3 w-3" />
                      {copy.minutesRead.replace("{count}", String(readMinutes))}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
