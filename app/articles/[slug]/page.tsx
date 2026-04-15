import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedArticle, getPublishedArticleSlugs } from "@/lib/hygraph";
import { getArticleUrl, getSiteUrl } from "@/lib/site";
import { formatPublishDate, markdownToParagraphs } from "@/lib/utils";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const slugs = await getPublishedArticleSlugs().catch(() => []);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);

  if (!article) {
    return {
      title: "Article not found"
    };
  }

  const title = article.title;
  const description = article.excerpt;
  const canonical = `/articles/${article.slug}`;
  const image = article.coverImage?.url;

  return {
    title,
    description,
    alternates: {
      canonical
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      publishedTime: article.publicationDate ?? undefined,
      images: image ? [{ url: image, alt: article.coverImage?.fileName ?? article.title }] : undefined
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : undefined
    }
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getPublishedArticle(slug);

  if (!article) {
    notFound();
  }

  const articleUrl = getArticleUrl(article.slug);
  const isSvg = article.coverImage?.fileName?.toLowerCase().endsWith(".svg") ?? false;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publicationDate ?? undefined,
    mainEntityOfPage: articleUrl,
    image: article.coverImage?.url ? [article.coverImage.url] : undefined,
    author: {
      "@type": "Organization",
      name: "ContentHD Daily"
    },
    publisher: {
      "@type": "Organization",
      name: "ContentHD Daily",
      url: getSiteUrl()
    }
  };

  return (
    <main className="shell article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd)
        }}
      />
      <Link href="/">Back to homepage</Link>
      <span className="badge">Published article</span>
      <h1>{article.title}</h1>
      <div className="article-card-meta">
        <span>{formatPublishDate(article.publicationDate)}</span>
        <span>/{article.slug}</span>
      </div>
      {article.coverImage?.url ? (
        <div className="preview-cover">
          <Image
            src={article.coverImage.url}
            alt={article.coverImage.fileName ?? article.title}
            width={1440}
            height={810}
            unoptimized={isSvg}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ) : null}
      <div className="article-body">
        {markdownToParagraphs(article.contentMarkdown).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </main>
  );
}
