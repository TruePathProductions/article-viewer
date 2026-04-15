import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/hygraph";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const articles = await getPublishedArticles().catch(() => []);

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1
    },
    ...articles.map((article) => ({
      url: `${siteUrl}/articles/${article.slug}`,
      lastModified: article.publicationDate ? new Date(article.publicationDate) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8
    }))
  ];
}
