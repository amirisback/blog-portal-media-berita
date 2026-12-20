import Image from "next/image";
import Link from "next/link";
import { AD_SLOTS } from "@/data/ads";
import { POPULAR_TAGS } from "@/data/categories";
import {
  estimateReadingTimeMinutes,
  formatCompactViews,
  formatIndonesianDate,
  getAllArticles,
  getAllCategories,
  getArticlesByCategory,
  getAuthorBySlug,
  getCategoryBySlug,
  getFeaturedArticles,
  getTrendingArticles,
  slugify,
} from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";
import { ArticleCard } from "./_components/article-card";
import { AdSlot } from "./_components/ad-slot";
import { NewsletterBox } from "./_components/newsletter-box";
import { ArrowRightIcon, ClockIcon } from "./_components/icons";

export default async function HomePage() {
  const { locale, dict } = await getCurrentDictionary();
  const featuredList = getFeaturedArticles();
  const leadArticle = featuredList[0] ?? getAllArticles()[0]!;
  const secondaryArticles = featuredList.slice(1, 3);
  const allArticles = getAllArticles();
  const latestArticles = allArticles
    .filter((article) => article.slug !== leadArticle.slug)
    .slice(0, 6);
  const trendingArticles = getTrendingArticles(5);
  const categories = getAllCategories();
  const leadCategory = getCategoryBySlug(leadArticle.categorySlug);
  const leadAuthor = getAuthorBySlug(leadArticle.authorSlug);
  const leadReadMinutes = estimateReadingTimeMinutes(leadArticle);
  const websiteJsonLd = generateWebsiteJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <SiteHeader activePath="/" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {/* Hero Broadsheet Grid */}
        <section
          aria-label={dict.portal.featuredLabel}
          className="grid gap-8 border-b border-border pb-10 lg:grid-cols-[1.65fr_1fr] lg:items-start"
        >
          {/* Lead Featured Headline (single H1 on homepage) */}
          <article className="group flex flex-col">
            <div className="mb-3 flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full bg-primary"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-semibold tracking-widest text-primary uppercase">
                {dict.portal.featuredLabel}
              </span>
            </div>

            <Link
              href={`/artikel/${leadArticle.slug}`}
              className="relative block aspect-[16/9] w-full overflow-hidden rounded-md border border-border bg-muted"
            >
              <Image
                src={leadArticle.coverImage}
                alt={leadArticle.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>

            <div className="mt-5 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                {leadCategory && (
                  <Link
                    href={`/kategori/${leadCategory.slug}`}
                    className="font-mono font-semibold tracking-wider text-primary uppercase hover:underline"
                  >
                    {leadCategory.name}
                  </Link>
                )}
                <span className="text-border" aria-hidden="true">
                  •
                </span>
                <time
                  dateTime={leadArticle.publishedAt}
                  className="font-mono text-muted-foreground"
                >
                  {formatIndonesianDate(leadArticle.publishedAt)}
                </time>
                <span className="text-border" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {dict.portal.minutesRead.replace(
                    "{count}",
                    String(leadReadMinutes)
                  )}
                </span>
              </div>

              <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
                <Link
                  href={`/artikel/${leadArticle.slug}`}
                  className="transition-colors group-hover:text-primary"
                >
                  {leadArticle.title}
                </Link>
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {leadArticle.excerpt}
              </p>

              {leadAuthor && (
                <div className="flex items-center gap-3 pt-1">
                  <Image
                    src={leadAuthor.avatar}
                    alt={leadAuthor.name}
                    width={36}
                    height={36}
                    className="rounded-full border border-border"
                  />
                  <div className="text-xs">
                    <Link
                      href={`/penulis/${leadAuthor.slug}`}
                      className="font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {leadAuthor.name}
                    </Link>
                    <p className="text-muted-foreground">{leadAuthor.role}</p>
                  </div>
                </div>
              )}
            </div>
          </article>

          {/* Secondary Headlines */}
          <div className="flex flex-col border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div className="mb-4 flex items-center justify-between border-b border-rule pb-2">
              <h2 className="font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
                {dict.portal.secondaryLabel}
              </h2>
              <Link
                href="/cari?urut=terpopuler"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-primary hover:underline"
              >
                {dict.portal.categoryExplore}
                <ArrowRightIcon className="h-3 w-3" />
              </Link>
            </div>
            <div className="flex flex-col">
              {secondaryArticles.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  variant="compact"
                  minutesLabel={dict.portal.minutesRead}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Leaderboard Sponsored Slot (Zero CLS) */}
        <div className="my-10">
          <AdSlot
            slot={AD_SLOTS.homeLeaderboard!}
            badgeText={dict.ads.sponsoredBadge}
            disclosureText={dict.ads.disclosure}
          />
        </div>

        {/* Latest Articles + Trending Sidebar */}
        <section className="grid gap-10 lg:grid-cols-[1.65fr_1fr] lg:items-start">
          <div>
            <div className="mb-6 flex items-end justify-between border-b-2 border-rule pb-2.5">
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {dict.portal.latestTitle}
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {dict.portal.latestSubtitle}
                </p>
              </div>
              <Link
                href="/cari"
                className="hidden shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline sm:inline-flex"
              >
                {dict.portal.categoryExplore}
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
              {latestArticles.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  variant="standard"
                  minutesLabel={dict.portal.minutesRead}
                />
              ))}
            </div>
          </div>

          {/* Sidebar: Trending + Popular Tags + Fixed Sidebar Ad */}
          <aside className="space-y-8 lg:sticky lg:top-20">
            <div className="rounded-md border border-border bg-card p-5">
              <h2 className="mb-4 border-b-2 border-primary pb-2 font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
                {dict.portal.trendingTitle}
              </h2>
              <ol className="divide-y divide-border">
                {trendingArticles.map((article, index) => {
                  const category = getCategoryBySlug(article.categorySlug);
                  return (
                    <li
                      key={article.slug}
                      className="flex gap-3.5 py-3.5 first:pt-1 last:pb-1"
                    >
                      <span
                        aria-hidden="true"
                        className="font-serif text-2xl font-bold leading-none text-primary/45 tabular-nums"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 space-y-1">
                        {category && (
                          <span className="block font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
                            {category.shortName}
                          </span>
                        )}
                        <Link
                          href={`/artikel/${article.slug}`}
                          className="block font-serif text-base font-semibold leading-snug text-foreground transition-colors hover:text-primary"
                        >
                          {article.title}
                        </Link>
                        <p className="font-mono text-[11px] text-muted-foreground">
                          {dict.portal.viewsCount.replace(
                            "{count}",
                            formatCompactViews(article.views)
                          )}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <AdSlot
              slot={AD_SLOTS.sidebarBox!}
              badgeText={dict.ads.sponsoredBadge}
              disclosureText={dict.ads.disclosure}
            />

            <div className="rounded-md border border-border bg-card p-5">
              <h2 className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
                {dict.portal.popularTags}
              </h2>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map((tag) => (
                  <Link
                    key={tag}
                    href={`/cari?tag=${encodeURIComponent(slugify(tag))}`}
                    className="inline-flex items-center rounded-sm border border-border bg-secondary/70 px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-primary"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>

        {/* Grouped Category Sections */}
        <section className="mt-14 space-y-12 border-t border-border pt-12">
          <div className="grid gap-10 md:grid-cols-2">
            {categories.map((category) => {
              const items = getArticlesByCategory(category.slug).slice(0, 3);
              return (
                <div
                  key={category.slug}
                  className="flex flex-col border-t-2 border-rule pt-4"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] font-semibold tracking-widest text-primary uppercase">
                        {category.accentLabel}
                      </p>
                      <h2 className="font-serif text-2xl font-semibold text-foreground">
                        <Link
                          href={`/kategori/${category.slug}`}
                          className="transition-colors hover:text-primary"
                        >
                          {category.name}
                        </Link>
                      </h2>
                    </div>
                    <Link
                      href={`/kategori/${category.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-primary hover:underline"
                    >
                      {dict.portal.categoryExplore}
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>

                  <div className="flex flex-col divide-y divide-border">
                    {items.map((article, idx) => (
                      <div
                        key={article.slug}
                        className={idx === 0 ? "pb-4" : "py-4"}
                      >
                        <ArticleCard
                          article={article}
                          variant={idx === 0 ? "horizontal" : "compact"}
                          showImage={idx === 0}
                          showExcerpt={idx === 0}
                          minutesLabel={dict.portal.minutesRead}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Newsletter Section */}
        <div className="mt-14">
          <NewsletterBox copy={dict.newsletter} />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
