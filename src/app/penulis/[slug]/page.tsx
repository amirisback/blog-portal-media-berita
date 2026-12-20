import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllAuthors,
  getArticlesByAuthor,
  getAuthorBySlug,
} from "@/lib/articles";
import { getCurrentDictionary } from "@/lib/i18n-server";
import {
  generateBreadcrumbJsonLd,
  generatePageSeo,
  generateProfilePageJsonLd,
} from "@/lib/seo";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { Breadcrumb } from "@/app/_components/breadcrumb";
import { ArticleCard } from "@/app/_components/article-card";
import { CheckIcon } from "@/app/_components/icons";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): Array<{ slug: string }> {
  return getAllAuthors().map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({
  params,
}: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getCurrentDictionary();
  const author = getAuthorBySlug(slug);

  if (!author) {
    return generatePageSeo({
      title: "Penulis Tidak Ditemukan",
      description: "Profil redaksi tidak ditemukan.",
      locale,
      pathname: `/penulis/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: `${author.name} — ${author.role}`,
    description: author.bio,
    locale,
    pathname: `/penulis/${author.slug}`,
    ogType: "profile",
    images: [
      `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}${author.avatar}`,
    ],
  });
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const { dict } = await getCurrentDictionary();
  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const articles = getArticlesByAuthor(author.slug);
  const allAuthors = getAllAuthors();

  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: dict.nav.home, pathname: "/" },
    { name: author.name, pathname: `/penulis/${author.slug}` },
  ]);
  const profileJsonLd = generateProfilePageJsonLd(author);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <SiteHeader activePath={`/penulis/${author.slug}`} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        <Breadcrumb
          items={[
            { label: dict.nav.home, href: "/" },
            {
              label: dict.portal.authorsHeading,
              href: "/penulis/nadia-pratama",
            },
            { label: author.name },
          ]}
        />

        {/* Author E-E-A-T Header Card */}
        <section className="mb-12 grid gap-8 rounded-md border border-border bg-card p-6 sm:p-8 lg:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-start gap-4">
            <Image
              src={author.avatar}
              alt={author.name}
              width={128}
              height={128}
              priority
              className="rounded-full border-2 border-border"
            />
            <div className="flex flex-wrap gap-2">
              {author.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={
                    social.url.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex h-8 items-center rounded-sm border border-border bg-secondary/70 px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-widest text-primary uppercase">
                {dict.author.profileEyebrow}
              </p>
              <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {author.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {author.role} ·{" "}
                {dict.author.experienceLabel.replace(
                  "{years}",
                  String(author.experienceYears)
                )}
              </p>
            </div>

            <p className="max-w-3xl text-base leading-relaxed text-foreground">
              {author.bio}
            </p>

            <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {dict.author.beatLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {author.beat}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {dict.author.locationLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {author.location}, Indonesia
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <h2 className="mb-2.5 font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
                {dict.author.credentialsTitle}
              </h2>
              <ul className="space-y-1.5">
                {author.credentials.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Published Archive */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-rule pb-2.5">
            <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
              {dict.author.archiveTitle}
            </h2>
            <p className="font-mono text-xs text-muted-foreground">
              {dict.author.totalArticles.replace(
                "{count}",
                String(articles.length)
              )}
            </p>
          </div>

          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard
                key={article.slug}
                article={article}
                minutesLabel={dict.portal.minutesRead}
              />
            ))}
          </div>
        </section>

        {/* Other Editors */}
        <section className="mt-14 border-t border-border pt-8">
          <h2 className="mb-4 font-mono text-[11px] font-semibold tracking-widest text-foreground uppercase">
            {dict.portal.authorsHeading}
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {allAuthors.map((editor) => {
              const isCurrent = editor.slug === author.slug;
              return (
                <Link
                  key={editor.slug}
                  href={`/penulis/${editor.slug}`}
                  className={`flex items-center gap-3 rounded-md border p-4 transition-colors ${
                    isCurrent
                      ? "border-primary bg-accent/50"
                      : "border-border bg-card hover:border-primary"
                  }`}
                >
                  <Image
                    src={editor.avatar}
                    alt={editor.name}
                    width={48}
                    height={48}
                    className="rounded-full border border-border"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-serif text-base font-semibold text-foreground">
                      {editor.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {editor.role}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
