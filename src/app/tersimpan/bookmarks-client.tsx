"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import type { Article, Author, Category } from "@/data/types";
import {
  estimateReadingTimeMinutes,
  formatIndonesianDate,
} from "@/lib/articles";
import {
  readBookmarkedSlugs,
  subscribeBookmarks,
  writeBookmarkedSlugs,
} from "@/app/_components/bookmark-storage";
import { ClockIcon, TrashIcon } from "@/app/_components/icons";

interface BookmarksCopy {
  emptyTitle: string;
  emptyDescription: string;
  browseArticles: string;
  remove: string;
  clearAll: string;
  savedCount: string;
  privacyNote: string;
  minutesRead: string;
}

interface BookmarksClientProps {
  articles: Article[];
  categories: Category[];
  authors: Author[];
  copy: BookmarksCopy;
}

const EMPTY_SLUGS: string[] = [];

let cachedRaw = "";
let cachedSlugs: string[] = EMPTY_SLUGS;

function getBookmarksSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_SLUGS;
  const raw = window.localStorage.getItem("jurnal-nusantara:bookmarks") ?? "";
  if (raw === cachedRaw) {
    return cachedSlugs;
  }
  cachedRaw = raw;
  cachedSlugs = readBookmarkedSlugs();
  return cachedSlugs;
}

function getServerBookmarksSnapshot(): string[] {
  return EMPTY_SLUGS;
}

export function BookmarksClient({
  articles,
  categories,
  authors,
  copy,
}: BookmarksClientProps) {
  const savedSlugs = useSyncExternalStore(
    subscribeBookmarks,
    getBookmarksSnapshot,
    getServerBookmarksSnapshot
  );

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c])),
    [categories]
  );
  const authorMap = useMemo(
    () => new Map(authors.map((a) => [a.slug, a])),
    [authors]
  );
  const articleMap = useMemo(
    () => new Map(articles.map((a) => [a.slug, a])),
    [articles]
  );

  const savedArticles = useMemo(
    () =>
      savedSlugs
        .map((slug) => articleMap.get(slug))
        .filter((item): item is Article => item !== undefined),
    [savedSlugs, articleMap]
  );

  function handleRemove(slug: string) {
    writeBookmarkedSlugs(savedSlugs.filter((item) => item !== slug));
  }

  function handleClearAll() {
    writeBookmarkedSlugs([]);
  }

  if (savedArticles.length === 0) {
    return (
      <div className="rounded-md border border-border bg-card px-6 py-16 text-center">
        <h2 className="font-serif text-2xl font-semibold text-foreground">
          {copy.emptyTitle}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          {copy.emptyDescription}
        </p>
        <Link
          href="/cari"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {copy.browseArticles}
        </Link>
        <p className="mt-6 text-xs text-muted-foreground">{copy.privacyNote}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <p className="font-mono text-xs font-medium text-muted-foreground">
          {copy.savedCount.replace("{count}", String(savedArticles.length))}
        </p>
        <button
          type="button"
          onClick={handleClearAll}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-destructive hover:underline"
        >
          <TrashIcon className="h-3.5 w-3.5" />
          {copy.clearAll}
        </button>
      </div>

      <div className="divide-y divide-border">
        {savedArticles.map((article) => {
          const cat = categoryMap.get(article.categorySlug);
          const author = authorMap.get(article.authorSlug);
          const readMinutes = estimateReadingTimeMinutes(article);
          return (
            <article
              key={article.slug}
              className="grid gap-5 py-6 first:pt-2 sm:grid-cols-[220px_1fr]"
            >
              <Link
                href={`/artikel/${article.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted"
              >
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 220px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
                    {cat && (
                      <Link
                        href={`/kategori/${cat.slug}`}
                        className="font-mono font-semibold tracking-wider text-primary uppercase hover:underline"
                      >
                        {cat.name}
                      </Link>
                    )}
                    <time
                      dateTime={article.publishedAt}
                      className="font-mono text-muted-foreground"
                    >
                      {formatIndonesianDate(article.publishedAt)}
                    </time>
                    <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
                      <ClockIcon className="h-3 w-3" />
                      {copy.minutesRead.replace("{count}", String(readMinutes))}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl font-semibold leading-snug text-foreground">
                    <Link
                      href={`/artikel/${article.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  {author ? (
                    <Link
                      href={`/penulis/${author.slug}`}
                      className="text-xs font-medium text-foreground hover:text-primary"
                    >
                      {author.name}
                    </Link>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemove(article.slug)}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                    {copy.remove}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <p className="border-t border-border pt-4 text-xs text-muted-foreground">
        {copy.privacyNote}
      </p>
    </div>
  );
}
