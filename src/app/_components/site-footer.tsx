import Link from "next/link";
import { getAllAuthors, getAllCategories } from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";

export async function SiteFooter() {
  const { dict } = await getCurrentDictionary();
  const categories = getAllCategories();
  const authors = getAllAuthors();
  const year = String(new Date().getFullYear());

  return (
    <footer className="mt-16 border-t-2 border-rule bg-secondary/45">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand block */}
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-block font-serif text-3xl font-bold tracking-tight text-foreground"
            >
              Jurnal <span className="italic text-primary">Nusantara</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {dict.home.subtitle}
            </p>
            <p className="font-mono text-[11px] text-muted-foreground">
              {dict.portal.editionLabel}
            </p>
          </div>

          {/* Categories */}
          <div>
            <h2 className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
              {dict.portal.categoriesHeading}
            </h2>
            <ul className="space-y-2 text-sm">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/kategori/${category.slug}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial Desk */}
          <div>
            <h2 className="mb-3 font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
              {dict.portal.authorsHeading}
            </h2>
            <ul className="space-y-2 text-sm">
              {authors.map((author) => (
                <li key={author.slug}>
                  <Link
                    href={`/penulis/${author.slug}`}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {author.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/cari"
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  {dict.home.documentation}
                </Link>
              </li>
              <li>
                <Link
                  href="/tersimpan"
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  {dict.portal.savedNav}
                </Link>
              </li>
            </ul>
          </div>

          {/* Transparency & Ethics */}
          <div className="space-y-2.5">
            <h2 className="font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
              {dict.portal.editorialStandards}
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {dict.portal.editorialNote}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{dict.footer.copyright.replace("{year}", year)}</p>
          <p className="font-mono">{dict.footer.madeWith} Jurnal Nusantara</p>
        </div>
      </div>
    </footer>
  );
}
