// SEO configuration and helpers
// Centralized SEO settings used across the application

import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import type { Article, Author } from "@/data/types";
import { i18n } from "@/i18n/config";

// Base URL for the site — update in .env for production (trailing slashes stripped)
const rawSiteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
const SITE_NAME = process.env.NEXT_PUBLIC_APP_NAME || "Jurnal Nusantara";
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-jurnal-nusantara.webp`;

export const seoConfig = {
  siteUrl: SITE_URL,
  siteName: SITE_NAME,
  defaultLocale: i18n.defaultLocale,
  locales: i18n.locales,
} as const;

export interface AlternatesResult {
  canonical: string;
}

export interface BreadcrumbJsonLdItem {
  name: string;
  pathname: string;
}

/**
 * Generate canonical URL
 */
export function generateAlternates(pathname: string): AlternatesResult {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return {
    canonical: `${seoConfig.siteUrl}${cleanPath === "/" ? "" : cleanPath}`,
  };
}

/**
 * Generate Open Graph metadata for a page
 */
export function generateOgMetadata({
  title,
  description,
  locale,
  pathname = "",
  images,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
}): Metadata["openGraph"] {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const baseOg = {
    title,
    description,
    siteName: seoConfig.siteName,
    locale: locale === "id" ? "id_ID" : "en_US",
    alternateLocale: seoConfig.locales
      .filter((l) => l !== locale)
      .map((l) => (l === "id" ? "id_ID" : "en_US")),
    url: `${seoConfig.siteUrl}${cleanPath === "/" ? "" : cleanPath}`,
    images: images ?? [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  };

  if (type === "article") {
    return {
      ...baseOg,
      type: "article",
      publishedTime,
      modifiedTime,
      authors,
      tags,
    };
  }

  if (type === "profile") {
    return {
      ...baseOg,
      type: "profile",
    };
  }

  return {
    ...baseOg,
    type: "website",
  };
}

/**
 * Generate Twitter Card metadata
 */
export function generateTwitterMetadata({
  title,
  description,
  images,
}: {
  title: string;
  description: string;
  images?: string[];
}): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    title,
    description,
    images: images ?? [DEFAULT_OG_IMAGE],
  };
}

/**
 * Generate JSON-LD structured data for a WebSite with SearchAction
 */
export function generateWebsiteJsonLd(locale: Locale): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${seoConfig.siteUrl}/cari?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Generate JSON-LD structured data for an Organization (NewsMediaOrganization)
 */
export function generateOrganizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    logo: `${seoConfig.siteUrl}/icon-512x512.svg`,
  };
}

/**
 * Generate JSON-LD structured data for an Article
 */
export function generateArticleJsonLd({
  article,
  author,
  categoryName,
}: {
  article: Article;
  author: Author;
  categoryName: string;
}): Record<string, unknown> {
  const url = `${seoConfig.siteUrl}/artikel/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: [`${seoConfig.siteUrl}${article.coverImage}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: categoryName,
    keywords: article.tags.join(", "),
    inLanguage: "id-ID",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      url: `${seoConfig.siteUrl}/penulis/${author.slug}`,
    },
    publisher: {
      "@type": "Organization",
      name: seoConfig.siteName,
      url: seoConfig.siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${seoConfig.siteUrl}/icon-512x512.svg`,
      },
    },
  };
}

/**
 * Generate JSON-LD structured data for BreadcrumbList
 */
export function generateBreadcrumbJsonLd(
  items: BreadcrumbJsonLdItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => {
      const cleanPath = item.pathname.startsWith("/")
        ? item.pathname
        : `/${item.pathname}`;
      return {
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${seoConfig.siteUrl}${cleanPath === "/" ? "" : cleanPath}`,
      };
    }),
  };
}

/**
 * Generate JSON-LD structured data for an Author ProfilePage
 */
export function generateProfilePageJsonLd(
  author: Author
): Record<string, unknown> {
  const url = `${seoConfig.siteUrl}/penulis/${author.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      image: `${seoConfig.siteUrl}${author.avatar}`,
      url,
      sameAs: author.socials
        .filter((s) => s.url.startsWith("https://"))
        .map((s) => s.url),
    },
  };
}

/**
 * Generate full SEO metadata for a page
 * Combines title, description, Open Graph, Twitter, alternates
 */
export function generatePageSeo({
  title,
  description,
  locale,
  pathname = "",
  images,
  noIndex = false,
  ogType = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
}: {
  title: string;
  description: string;
  locale: Locale;
  pathname?: string;
  images?: string[];
  noIndex?: boolean;
  ogType?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
}): Metadata {
  const fullTitle =
    pathname === "" || pathname === "/"
      ? title
      : `${title} — ${seoConfig.siteName}`;

  return {
    metadataBase: new URL(seoConfig.siteUrl),
    title: fullTitle,
    description,
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        },
    icons: {
      icon: [
        { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
        { url: "/icon-192x192.svg", sizes: "192x192", type: "image/svg+xml" },
        { url: "/icon-512x512.svg", sizes: "512x512", type: "image/svg+xml" },
      ],
      apple: [
        { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      ],
    },
    alternates: generateAlternates(pathname),
    openGraph: generateOgMetadata({
      title: fullTitle,
      description,
      locale,
      pathname,
      images,
      type: ogType,
      publishedTime,
      modifiedTime,
      authors,
      tags,
    }),
    twitter: generateTwitterMetadata({ title: fullTitle, description, images }),
  };
}
