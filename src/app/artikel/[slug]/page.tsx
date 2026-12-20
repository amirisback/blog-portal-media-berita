import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AD_SLOTS } from "@/data/ads";
import {
  estimateReadingTimeMinutes,
  formatCompactViews,
  formatIndonesianDate,
  getAllArticles,
  getArticleBySlug,
  getAuthorBySlug,
  getCategoryBySlug,
  getRelatedArticles,
  getTableOfContents,
  slugify,
} from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";
import {
  generateArticleJsonLd,
  generateBreadcrumbJsonLd,
  generatePageSeo,
  seoConfig,
} from "@/lib/seo";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { Breadcrumb } from "@/app/_components/breadcrumb";
import { ReadingProgress } from "@/app/_components/reading-progress";
import { TableOfContents } from "@/app/_components/table-of-contents";
import { ArticleActions } from "@/app/_components/article-actions";
import { AdSlot } from "@/app/_components/ad-slot";
import { ArticleCard } from "@/app/_components/article-card";
import { NewsletterBox } from "@/app/_components/newsletter-box";
import { ArrowRightIcon, ClockIcon } from "@/app/_components/icons";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getCurrentDictionary();
  const article = getArticleBySlug(slug);

  if (!article) {
    return generatePageSeo({
      title: "Artikel Tidak Ditemukan",
      description: "Artikel yang Anda cari tidak tersedia.",
      locale,
      pathname: `/artikel/${slug}`,
      noIndex: true,
    });
  }

  const author = getAuthorBySlug(article.authorSlug);

  return generatePageSeo({
    title: article.title,
    description: article.excerpt,
    locale,
    pathname: `/artikel/${article.slug}`,
    ogType: "article",
    images: [`${seoConfig.siteUrl}${article.coverImage}`],
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: author ? [author.name] : undefined,
    tags: article.tags,
  });
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const { dict } = await getCurrentDictionary();
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const category = getCategoryBySlug(article.categorySlug);
  const author = getAuthorBySlug(article.authorSlug);
  const readMinutes = estimateReadingTimeMinutes(article);
  const tocItems = getTableOfContents(article);
  const relatedArticles = getRelatedArticles(article, 3);
  const shareUrl = `${seoConfig.siteUrl}/artikel/${article.slug}`;

  const breadcrumbItems = [
    { label: dict.nav.home, href: "/" },
    ...(category
      ? [{ label: category.name, href: `/kategori/${category.slug}` }]
      : []),
    { label: article.title },
  ];

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: dict.nav.home, pathname: "/" },
    ...(category
      ? [{ name: category.name, pathname: `/kategori/${category.slug}` }]
      : []),
    { name: article.title, pathname: `/artikel/${article.slug}` },
  ]);

  const articleJsonLd = author
    ? generateArticleJsonLd({
        article,
        author,
        categoryName: category?.name ?? "Berita",
      })
    : null;

  const insertAdAfterIndex = Math.max(
    0,
    Math.floor(article.sections.length / 2) - 1
  );

  return (
    <>
      <ReadingProgress ariaLabel={dict.article.readingProgressLabel} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {articleJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      )}

      <SiteHeader
        activePath={category ? `/kategori/${category.slug}` : undefined}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Breadcrumb items={breadcrumbItems} />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
          {/* Primary Article Column */}
          <article className="min-w-0">
            <header className="space-y-4">
              {category && (
                <Link
                  href={`/kategori/${category.slug}`}
                  className="inline-block font-mono text-xs font-semibold tracking-widest text-primary uppercase hover:underline"
                >
                  {category.name}
                </Link>
              )}

              <h1 className="max-w-3xl font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
                {article.title}
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>

              {/* Author + Timestamps + Reading Time */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {author && (
                  <div className="flex items-center gap-3">
                    <Image
                      src={author.avatar}
                      alt={author.name}
                      width={44}
                      height={44}
                      className="rounded-full border border-border"
                    />
                    <div className="text-xs">
                      <Link
                        href={`/penulis/${author.slug}`}
                        className="text-sm font-semibold text-foreground transition-colors hover:text-primary"
                      >
                        {author.name}
                      </Link>
                      <p className="text-muted-foreground">{author.role}</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span>
                    {dict.article.publishedLabel}:{" "}
                    <time dateTime={article.publishedAt}>
                      {formatIndonesianDate(article.publishedAt)}
                    </time>
                  </span>
                  <span className="text-border" aria-hidden="true">
                    •
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {dict.portal.minutesRead.replace(
                      "{count}",
                      String(readMinutes)
                    )}
                  </span>
                  <span className="text-border" aria-hidden="true">
                    •
                  </span>
                  <span>
                    {dict.portal.viewsCount.replace(
                      "{count}",
                      formatCompactViews(article.views)
                    )}
                  </span>
                </div>
              </div>

              <ArticleActions
                slug={article.slug}
                title={article.title}
                shareUrl={shareUrl}
                copy={{
                  bookmarkSave: dict.article.bookmarkSave,
                  bookmarkSaved: dict.article.bookmarkSaved,
                  shareLabel: dict.article.shareLabel,
                  copyLink: dict.article.copyLink,
                  copied: dict.article.copied,
                }}
              />
            </header>

            {/* Cover Illustration */}
            <figure className="my-7">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 72vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 font-mono text-[11px] text-muted-foreground">
                {article.coverAlt} — Ilustrasi Redaksi Jurnal Nusantara.
              </figcaption>
            </figure>

            {/* Key Takeaways Box */}
            {article.keyTakeaways.length > 0 && (
              <section
                aria-labelledby="key-takeaways-heading"
                className="mb-8 max-w-prose rounded-md border-l-4 border-primary bg-secondary/70 p-5"
              >
                <h2
                  id="key-takeaways-heading"
                  className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-primary uppercase"
                >
                  {dict.article.keyTakeaways}
                </h2>
                <ul className="space-y-2 text-sm leading-relaxed text-foreground">
                  {article.keyTakeaways.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Mobile Table of Contents */}
            <div className="mb-8 lg:hidden">
              <TableOfContents items={tocItems} title={dict.article.tocTitle} />
            </div>

            {/* Article Prose Body */}
            <div className="editorial-prose">
              {article.sections.map((section, index) => (
                <div key={section.id}>
                  <section aria-labelledby={section.id}>
                    {section.level === 2 ? (
                      <h2 id={section.id}>{section.heading}</h2>
                    ) : (
                      <h3 id={section.id}>{section.heading}</h3>
                    )}

                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}

                    {section.bulletPoints &&
                      section.bulletPoints.length > 0 && (
                        <ul>
                          {section.bulletPoints.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}

                    {section.quote && <blockquote>{section.quote}</blockquote>}
                  </section>

                  {index === insertAdAfterIndex && (
                    <AdSlot
                      slot={AD_SLOTS.inArticle!}
                      badgeText={dict.ads.sponsoredBadge}
                      disclosureText={dict.ads.disclosure}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Updated timestamp & Tags */}
            <div className="mt-10 max-w-prose space-y-5 border-t border-border pt-6">
              <p className="font-mono text-xs text-muted-foreground">
                {dict.article.updatedLabel}:{" "}
                <time dateTime={article.updatedAt}>
                  {formatIndonesianDate(article.updatedAt)}
                </time>
              </p>

              <div className="space-y-2">
                <p className="font-mono text-[11px] font-semibold tracking-widest text-muted-foreground uppercase">
                  {dict.article.tagsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/cari?tag=${encodeURIComponent(slugify(tag))}`}
                      className="inline-flex items-center rounded-sm border border-border bg-secondary/70 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-primary"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Author E-E-A-T Card */}
              {author && (
                <section className="rounded-md border border-border bg-card p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <Image
                      src={author.avatar}
                      alt={author.name}
                      width={72}
                      height={72}
                      className="shrink-0 rounded-full border border-border"
                    />
                    <div className="space-y-2">
                      <p className="font-mono text-[10px] font-semibold tracking-widest text-primary uppercase">
                        {dict.article.writtenBy}
                      </p>
                      <h2 className="font-serif text-xl font-semibold text-foreground">
                        <Link
                          href={`/penulis/${author.slug}`}
                          className="transition-colors hover:text-primary"
                        >
                          {author.name}
                        </Link>
                      </h2>
                      <p className="text-xs font-medium text-muted-foreground">
                        {author.role} · {author.location}
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {author.bio}
                      </p>
                      <Link
                        href={`/penulis/${author.slug}`}
                        className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-primary hover:underline"
                      >
                        {dict.article.viewProfile}
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </section>
              )}
            </div>
          </article>

          {/* Desktop Sticky Sidebar: ToC + Fixed Ad Slot + Newsletter */}
          <aside className="hidden space-y-6 lg:sticky lg:top-20 lg:block">
            <TableOfContents items={tocItems} title={dict.article.tocTitle} />
            <AdSlot
              slot={AD_SLOTS.sidebarBox!}
              badgeText={dict.ads.sponsoredBadge}
              disclosureText={dict.ads.disclosure}
            />
            <NewsletterBox copy={dict.newsletter} compact />
          </aside>
        </div>

        {/* Related Articles */}
        <section className="mt-16 border-t-2 border-rule pt-8">
          <h2 className="mb-6 font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {dict.article.relatedTitle}
          </h2>
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((related) => (
              <ArticleCard
                key={related.slug}
                article={related}
                minutesLabel={dict.portal.minutesRead}
              />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
