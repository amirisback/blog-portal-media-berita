import type { MetadataRoute } from "next";
import { seoConfig } from "@/lib/seo";
import {
  getAllArticles,
  getAllAuthors,
  getAllCategories,
} from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: seoConfig.siteUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${seoConfig.siteUrl}/cari`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
  ];

  const categoryEntries: MetadataRoute.Sitemap = getAllCategories().map(
    (category) => ({
      url: `${seoConfig.siteUrl}/kategori/${category.slug}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.85,
    })
  );

  const articleEntries: MetadataRoute.Sitemap = getAllArticles().map(
    (article) => ({
      url: `${seoConfig.siteUrl}/artikel/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const authorEntries: MetadataRoute.Sitemap = getAllAuthors().map(
    (author) => ({
      url: `${seoConfig.siteUrl}/penulis/${author.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [
    ...staticEntries,
    ...categoryEntries,
    ...articleEntries,
    ...authorEntries,
  ];
}
