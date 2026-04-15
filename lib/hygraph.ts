import { GraphQLClient, gql } from "graphql-request";
import type { ArticleSummary } from "@/types/article";

const endpoint = process.env.HYGRAPH_ENDPOINT;
const token = process.env.HYGRAPH_MUTATION_TOKEN;

function getGraphQLClient() {
  if (!endpoint) {
    throw new Error("Missing HYGRAPH_ENDPOINT.");
  }

  return new GraphQLClient(endpoint, {
    headers: token
      ? {
          Authorization: `Bearer ${token}`
        }
      : undefined
  });
}

type HygraphArticle = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  contentMarkdown: string;
  publicationDate?: string | null;
  coverImage?: {
    id: string;
    url: string;
    fileName?: string | null;
  } | null;
};

function mapArticle(article: HygraphArticle, stage?: string | null): ArticleSummary {
  return {
    ...article,
    stage
  };
}

export async function getPublishedArticles() {
  const client = getGraphQLClient();

  const query = gql`
    query PublishedArticles {
      articles(orderBy: publicationDate_DESC, stage: PUBLISHED) {
        id
        title
        slug
        excerpt
        contentMarkdown
        publicationDate
        coverImage {
          id
          url
          fileName
        }
      }
    }
  `;

  const data = await client.request<{ articles: HygraphArticle[] }>(query);
  return data.articles.map((article) => mapArticle(article, "PUBLISHED"));
}

export async function getPublishedArticleSlugs() {
  const client = getGraphQLClient();

  const query = gql`
    query PublishedArticleSlugs {
      articles(stage: PUBLISHED) {
        slug
      }
    }
  `;

  const data = await client.request<{ articles: Array<{ slug: string }> }>(query);
  return data.articles.map((article) => article.slug);
}

export async function getPublishedArticle(slug: string) {
  const client = getGraphQLClient();

  const query = gql`
    query PublishedArticle($slug: String!) {
      article(where: { slug: $slug }, stage: PUBLISHED) {
        id
        title
        slug
        excerpt
        contentMarkdown
        publicationDate
        coverImage {
          id
          url
          fileName
        }
      }
    }
  `;

  const data = await client.request<{ article: HygraphArticle | null }>(query, { slug });
  return data.article ? mapArticle(data.article, "PUBLISHED") : null;
}
