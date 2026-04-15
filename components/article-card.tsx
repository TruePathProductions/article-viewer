import Image from "next/image";
import Link from "next/link";
import type { ArticleSummary } from "@/types/article";
import { formatPublishDate } from "@/lib/utils";

type ArticleCardProps = {
  article: ArticleSummary;
};

export function ArticleCard({ article }: ArticleCardProps) {
  const isSvg = article.coverImage?.fileName?.toLowerCase().endsWith(".svg") ?? false;

  return (
    <article className="article-card">
      {article.coverImage?.url ? (
        <div className="preview-cover">
          <Image
            src={article.coverImage.url}
            alt={article.coverImage.fileName ?? article.title}
            width={960}
            height={540}
            unoptimized={isSvg}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      ) : null}
      <span className="badge">{article.stage ?? "Published"}</span>
      <div className="article-card-meta">
        <span>{formatPublishDate(article.publicationDate)}</span>
        <span>/{article.slug}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.excerpt}</p>
      <Link href={`/articles/${article.slug}`}>Read article</Link>
    </article>
  );
}
