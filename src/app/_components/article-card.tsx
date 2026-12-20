import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/types";
import {
  estimateReadingTimeMinutes,
  formatIndonesianDate,
  getAuthorBySlug,
  getCategoryBySlug,
} from "@/lib/articles";
import { ClockIcon } from "./icons";

interface ArticleCardProps {
  article: Article;
  variant?: "featured" | "standard" | "horizontal" | "compact";
  minutesLabel: string;
  priority?: boolean;
  showExcerpt?: boolean;
  showImage?: boolean;
}

export function ArticleCard({
  article,
  variant = "standard",
  minutesLabel,
  priority = false,
  showExcerpt = true,
  showImage = true,
}: ArticleCardProps) {
  const category = getCategoryBySlug(article.categorySlug);
  const author = getAuthorBySlug(article.authorSlug);
  const readMinutes = estimateReadingTimeMinutes(article);
  const readText = minutesLabel.replace("{count}", String(readMinutes));
  const formattedDate = formatIndonesianDate(article.publishedAt);

  if (variant === "featured") {
    return (
      <article className="group flex flex-col border-b border-border pb-6 lg:border-b-0 lg:pb-0">
        <Link
          href={`/artikel/${article.slug}`}
          className="relative block aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted"
        >
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {category && (
              <Link
                href={`/kategori/${category.slug}`}
                className="font-mono font-semibold tracking-wider text-primary uppercase transition-opacity hover:opacity-80"
              >
                {category.name}
              </Link>
            )}
            <span className="text-border" aria-hidden="true">
              •
            </span>
            <time
              dateTime={article.publishedAt}
              className="font-mono text-muted-foreground"
            >
              {formattedDate}
            </time>
            <span className="text-border" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
              <ClockIcon className="h-3.5 w-3.5" />
              {readText}
            </span>
          </div>

          <h2 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl">
            <Link
              href={`/artikel/${article.slug}`}
              className="transition-colors group-hover:text-primary"
            >
              {article.title}
            </Link>
          </h2>

          {showExcerpt && (
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
              {article.excerpt}
            </p>
          )}

          {author && (
            <div className="flex items-center gap-2.5 pt-1">
              <Image
                src={author.avatar}
                alt={author.name}
                width={32}
                height={32}
                className="rounded-full border border-border"
              />
              <div className="text-xs">
                <Link
                  href={`/penulis/${author.slug}`}
                  className="font-semibold text-foreground transition-colors hover:text-primary"
                >
                  {author.name}
                </Link>
                <span className="ml-2 text-muted-foreground">
                  {author.role}
                </span>
              </div>
            </div>
          )}
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group grid gap-4 border-b border-border py-5 first:pt-0 last:border-b-0 sm:grid-cols-[1fr_200px] sm:items-start">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
            {category && (
              <Link
                href={`/kategori/${category.slug}`}
                className="font-mono font-semibold tracking-wider text-primary uppercase hover:underline"
              >
                {category.shortName}
              </Link>
            )}
            <time
              dateTime={article.publishedAt}
              className="font-mono text-muted-foreground"
            >
              {formattedDate}
            </time>
            <span className="font-mono text-muted-foreground">{readText}</span>
          </div>

          <h3 className="font-serif text-xl font-semibold leading-snug text-foreground">
            <Link
              href={`/artikel/${article.slug}`}
              className="transition-colors group-hover:text-primary"
            >
              {article.title}
            </Link>
          </h3>

          {showExcerpt && (
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {article.excerpt}
            </p>
          )}

          {author && (
            <p className="text-xs text-muted-foreground">
              <Link
                href={`/penulis/${author.slug}`}
                className="font-medium text-foreground hover:text-primary"
              >
                {author.name}
              </Link>
            </p>
          )}
        </div>

        {showImage && (
          <Link
            href={`/artikel/${article.slug}`}
            className="relative order-first block aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted sm:order-last"
          >
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              sizes="(max-width: 640px) 100vw, 200px"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>
        )}
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group space-y-2 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0">
        {showImage && (
          <Link
            href={`/artikel/${article.slug}`}
            className="relative mb-3 block aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted"
          >
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>
        )}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
          {category && (
            <Link
              href={`/kategori/${category.slug}`}
              className="font-mono font-semibold tracking-wider text-primary uppercase hover:underline"
            >
              {category.shortName}
            </Link>
          )}
          <span className="font-mono text-muted-foreground">{readText}</span>
        </div>
        <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
          <Link
            href={`/artikel/${article.slug}`}
            className="transition-colors group-hover:text-primary"
          >
            {article.title}
          </Link>
        </h3>
        {author && (
          <p className="text-xs text-muted-foreground">
            <Link
              href={`/penulis/${author.slug}`}
              className="hover:text-primary"
            >
              {author.name}
            </Link>{" "}
            · <time dateTime={article.publishedAt}>{formattedDate}</time>
          </p>
        )}
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col border-b border-border pb-6">
      {showImage && (
        <Link
          href={`/artikel/${article.slug}`}
          className="relative mb-4 block aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted"
        >
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col space-y-2.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px]">
          {category && (
            <Link
              href={`/kategori/${category.slug}`}
              className="font-mono font-semibold tracking-wider text-primary uppercase hover:underline"
            >
              {category.shortName}
            </Link>
          )}
          <span className="text-border" aria-hidden="true">
            •
          </span>
          <time
            dateTime={article.publishedAt}
            className="font-mono text-muted-foreground"
          >
            {formattedDate}
          </time>
        </div>

        <h3 className="font-serif text-xl font-semibold leading-snug text-foreground">
          <Link
            href={`/artikel/${article.slug}`}
            className="transition-colors group-hover:text-primary"
          >
            {article.title}
          </Link>
        </h3>

        {showExcerpt && (
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
            {article.excerpt}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-xs text-muted-foreground">
          {author ? (
            <Link
              href={`/penulis/${author.slug}`}
              className="font-medium text-foreground transition-colors hover:text-primary"
            >
              {author.name}
            </Link>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
            <ClockIcon className="h-3 w-3" />
            {readText}
          </span>
        </div>
      </div>
    </article>
  );
}
