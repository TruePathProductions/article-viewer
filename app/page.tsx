import type { Metadata } from "next";
import { getPublishedArticles } from "@/lib/hygraph";
import { formatPublishDate } from "@/lib/utils";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Recent Articles",
  description: "Read the most recent Hygraph articles in a clean, SEO-friendly publication layout.",
  alternates: {
    canonical: "/"
  }
};

export default async function HomePage() {
  const articles = await getPublishedArticles().catch(() => []);
  const recentArticles = articles.slice(0, 3);

  return (
    <main className="shell">
      <section className="hero hero-compact">
        <p className="eyebrow">ContentHD Daily</p>
        <h1>Recent articles, organized for easy reading.</h1>
        <p>
          A simple publication front page powered by Hygraph and Next.js, with the newest stories featured first and a
          complete archive list just below.
        </p>
      </section>

      <section className="grid reading-grid">
        <div className="panel">
          <div className="panel-content">
            <div className="section-title">
              <h2>Most recent</h2>
              <span>{recentArticles.length} article{recentArticles.length === 1 ? "" : "s"}</span>
            </div>
            <div className="recent-stack">
              {recentArticles.length ? (
                recentArticles.map((article, index) => (
                  <article key={article.id} className="recent-article">
                    <div className="recent-article-meta">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{formatPublishDate(article.publicationDate)}</span>
                    </div>
                    <h2>
                      <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p>{article.excerpt}</p>
                  </article>
                ))
              ) : (
                <div className="status status-info">
                  No published articles yet. Add published stories in Hygraph and they will appear here automatically.
                </div>
              )}
            </div>
          </div>
        </div>

        <aside className="panel">
          <div className="panel-content">
            <div className="section-title">
              <h2>All articles</h2>
              <span>{articles.length} live in Hygraph</span>
            </div>
            <div className="article-directory">
              {articles.length ? (
                articles.map((article) => (
                  <Link key={article.id} href={`/articles/${article.slug}`} className="directory-link">
                    <span>{article.title}</span>
                    <small>{formatPublishDate(article.publicationDate)}</small>
                  </Link>
                ))
              ) : (
                <div className="status status-info">
                  No published articles yet. Add published stories in Hygraph and they will appear here automatically.
                </div>
              )}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
