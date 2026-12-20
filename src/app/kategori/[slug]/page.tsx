import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AD_SLOTS } from "@/data/ads";
import {
  getAllCategories,
  getArticlesByCategory,
  getCategoryBySlug,
  paginateItems,
} from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateBreadcrumbJsonLd, generatePageSeo } from "@/lib/seo";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { Breadcrumb } from "@/app/_components/breadcrumb";
import { ArticleCard } from "@/app/_components/article-card";
import { AdSlot } from "@/app/_components/ad-slot";
import { ArrowLeftIcon, ArrowRightIcon } from "@/app/_components/icons";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ halaman?: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getCurrentDictionary();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return generatePageSeo({
      title: "Kategori Tidak Ditemukan",
      description: "Rubrik yang Anda cari tidak tersedia.",
      locale,
      pathname: `/kategori/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: `${category.name} — Arsip & Analisis`,
    description: category.seoDescription,
    locale,
    pathname: `/kategori/${category.slug}`,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const resolvedSearch = await searchParams;
  const { dict } = await getCurrentDictionary();
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const allCategories = getAllCategories();
  const categoryArticles = getArticlesByCategory(category.slug);
  const requestedPage = Number(resolvedSearch.halaman ?? "1");
  const paginated = paginateItems(categoryArticles, requestedPage, 6);

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: dict.nav.home, pathname: "/" },
    { name: category.name, pathname: `/kategori/${category.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SiteHeader activePath={`/kategori/${category.slug}`} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Breadcrumb
          items={[
            { label: dict.nav.home, href: "/" },
            { label: category.name },
          ]}
        />

        <header className="mb-8 border-b-2 border-rule pb-6">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-primary uppercase">
            {category.accentLabel}
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {category.seoDescription}
          </p>
          <p className="mt-3 font-mono text-xs text-muted-foreground">
            {dict.category.articleCount.replace(
              "{count}",
              String(categoryArticles.length)
            )}
          </p>
        </header>

        {/* Category Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            href="/cari"
            className="inline-flex h-9 items-center rounded-sm border border-border bg-card px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {dict.category.allCategories}
          </Link>
          {allCategories.map((item) => {
            const isActive = item.slug === category.slug;
            return (
              <Link
                key={item.slug}
                href={`/kategori/${item.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex h-9 items-center rounded-sm border px-3.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Article Grid */}
        {paginated.items.length === 0 ? (
          <div className="rounded-md border border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">
              {dict.category.emptyState}
            </p>
          </div>
        ) : (
          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {paginated.items.map((article, index) => (
              <ArticleCard
                key={article.slug}
                article={article}
                priority={index < 2}
                minutesLabel={dict.portal.minutesRead}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {paginated.totalPages > 1 && (
          <nav
            aria-label="Paginasi artikel"
            className="mt-10 flex items-center justify-between border-t border-border pt-6"
          >
            {paginated.hasPrev ? (
              <Link
                href={`/kategori/${category.slug}?halaman=${paginated.page - 1}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                {dict.category.prevPage}
              </Link>
            ) : (
              <span />
            )}

            <span className="font-mono text-xs text-muted-foreground">
              {dict.category.pageLabel
                .replace("{page}", String(paginated.page))
                .replace("{total}", String(paginated.totalPages))}
            </span>

            {paginated.hasNext ? (
              <Link
                href={`/kategori/${category.slug}?halaman=${paginated.page + 1}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-border bg-card px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {dict.category.nextPage}
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}

        {/* Sponsored Slot */}
        <div className="mt-12">
          <AdSlot
            slot={AD_SLOTS.homeLeaderboard!}
            badgeText={dict.ads.sponsoredBadge}
            disclosureText={dict.ads.disclosure}
          />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
