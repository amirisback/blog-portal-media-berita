import type { Metadata } from "next";
import {
  getAllArticles,
  getAllAuthors,
  getAllCategories,
} from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { Breadcrumb } from "@/app/_components/breadcrumb";
import { BookmarksClient } from "./bookmarks-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();
  return generatePageSeo({
    title: dict.bookmarks.title,
    description: dict.bookmarks.subtitle,
    locale,
    pathname: "/tersimpan",
    noIndex: true,
  });
}

export default async function BookmarksPage() {
  const { dict } = await getCurrentDictionary();
  const articles = getAllArticles();
  const categories = getAllCategories();
  const authors = getAllAuthors();

  return (
    <>
      <SiteHeader activePath="/tersimpan" />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Breadcrumb
          items={[
            { label: dict.nav.home, href: "/" },
            { label: dict.bookmarks.title },
          ]}
        />

        <header className="mb-8 border-b-2 border-rule pb-5">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {dict.bookmarks.title}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-muted-foreground">
            {dict.bookmarks.subtitle}
          </p>
        </header>

        <BookmarksClient
          articles={articles}
          categories={categories}
          authors={authors}
          copy={{
            emptyTitle: dict.bookmarks.emptyTitle,
            emptyDescription: dict.bookmarks.emptyDescription,
            browseArticles: dict.bookmarks.browseArticles,
            remove: dict.bookmarks.remove,
            clearAll: dict.bookmarks.clearAll,
            savedCount: dict.bookmarks.savedCount,
            privacyNote: dict.bookmarks.privacyNote,
            minutesRead: dict.portal.minutesRead,
          }}
        />
      </main>

      <SiteFooter />
    </>
  );
}
