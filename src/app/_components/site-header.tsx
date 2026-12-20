import Link from "next/link";
import { getAllCategories } from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { SearchIcon } from "./icons";
import { BookmarkNavBadge } from "./bookmark-nav-badge";

interface SiteHeaderProps {
  activePath?: string;
}

function getHeaderDateLabel(locale: string): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

export async function SiteHeader({ activePath = "/" }: SiteHeaderProps) {
  const { locale, dict } = await getCurrentDictionary();
  const categories = getAllCategories();
  const dateLabel = getHeaderDateLabel(locale);

  return (
    <header className="w-full bg-background">
      {/* Top dateline utility strip */}
      <div className="border-b border-border bg-secondary/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[11px] sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5 font-mono text-muted-foreground">
            <span className="font-semibold tracking-wider text-primary uppercase">
              {dict.portal.editionLabel}
            </span>
            <span className="hidden text-border sm:inline" aria-hidden="true">
              |
            </span>
            <span className="hidden truncate sm:inline">{dateLabel}</span>
          </div>
          <div className="flex shrink-0 items-center gap-3 font-mono text-muted-foreground">
            <Link href="/cari" className="transition-colors hover:text-primary">
              {dict.common.search}
            </Link>
            <span className="text-border" aria-hidden="true">
              ·
            </span>
            <Link
              href="/penulis/nadia-pratama"
              className="transition-colors hover:text-primary"
            >
              {dict.portal.authorsHeading}
            </Link>
          </div>
        </div>
      </div>

      {/* Broadsheet Masthead */}
      <div className="border-b border-rule">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-5 text-center sm:px-6 sm:py-6">
          <Link
            href="/"
            className="font-serif text-4xl font-bold tracking-tight text-foreground transition-colors hover:text-primary sm:text-5xl"
          >
            Jurnal <span className="italic text-primary">Nusantara</span>
          </Link>
          <p className="mt-1.5 font-mono text-[11px] tracking-widest text-muted-foreground uppercase sm:text-xs">
            {dict.portal.tagline}
          </p>
        </div>
      </div>

      {/* Sticky Category Navigation */}
      <nav
        aria-label="Navigasi utama"
        className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex h-13 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none] sm:gap-2">
            <Link
              href="/"
              aria-current={activePath === "/" ? "page" : undefined}
              className={`shrink-0 rounded-sm px-2.5 py-1.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                activePath === "/"
                  ? "text-primary underline decoration-2 underline-offset-8"
                  : "text-foreground hover:text-primary"
              }`}
            >
              {dict.nav.home}
            </Link>
            {categories.map((category) => {
              const href = `/kategori/${category.slug}`;
              const isActive = activePath === href;
              return (
                <Link
                  key={category.slug}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`shrink-0 rounded-sm px-2.5 py-1.5 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                    isActive
                      ? "font-semibold text-primary underline decoration-2 underline-offset-8"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category.name}
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/cari"
              aria-label={dict.common.search}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary sm:w-auto sm:gap-1.5 sm:px-3"
            >
              <SearchIcon className="h-4 w-4" />
              <span className="hidden text-xs font-medium sm:inline">
                {dict.common.search}
              </span>
            </Link>
            <BookmarkNavBadge label={dict.portal.savedNav} />
          </div>
        </div>
      </nav>
    </header>
  );
}
