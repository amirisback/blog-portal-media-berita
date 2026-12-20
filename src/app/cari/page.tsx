import type { Metadata } from "next";
import {
  getAllArticles,
  getAllAuthors,
  getAllCategories,
} from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateBreadcrumbJsonLd, generatePageSeo } from "@/lib/seo";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { Breadcrumb } from "@/app/_components/breadcrumb";
import { SearchClient } from "./search-client";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    kategori?: string;
    tag?: string;
    urut?: string;
  }>;
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.search.title,
    description: dict.search.subtitle,
    locale,
    pathname: "/cari",
  });
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolved = await searchParams;
  const { dict } = await getCurrentDictionary();
  const articles = getAllArticles();
  const categories = getAllCategories();
  const authors = getAllAuthors();

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: dict.nav.home, pathname: "/" },
    { name: dict.common.search, pathname: "/cari" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <SiteHeader activePath="/cari" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Breadcrumb
          items={[
            { label: dict.nav.home, href: "/" },
            { label: dict.common.search },
          ]}
        />

        <header className="mb-8 border-b-2 border-rule pb-5">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {dict.search.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-muted-foreground">
            {dict.search.subtitle}
          </p>
        </header>

        <SearchClient
          articles={articles}
          categories={categories}
          authors={authors}
          initialQuery={resolved.q ?? ""}
          initialCategory={resolved.kategori ?? "semua"}
          initialTag={resolved.tag ?? ""}
          initialSort={
            resolved.urut === "terpopuler" ? "terpopuler" : "terbaru"
          }
          copy={{
            inputLabel: dict.search.inputLabel,
            inputPlaceholder: dict.search.inputPlaceholder,
            categoryFilterLabel: dict.search.categoryFilterLabel,
            sortLabel: dict.search.sortLabel,
            sortLatest: dict.search.sortLatest,
            sortPopular: dict.search.sortPopular,
            resultCount: dict.search.resultCount,
            emptyTitle: dict.search.emptyTitle,
            emptyDescription: dict.search.emptyDescription,
            resetFilter: dict.search.resetFilter,
            activeTag: dict.search.activeTag,
            allCategories: dict.category.allCategories,
            minutesRead: dict.portal.minutesRead,
            popularTags: dict.portal.popularTags,
          }}
        />
      </main>

      <SiteFooter />
    </>
  );
}
