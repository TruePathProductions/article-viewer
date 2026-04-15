export type ArticleSummary = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  contentMarkdown: string;
  publicationDate?: string | null;
  stage?: string | null;
  coverImage?: {
    id?: string;
    url: string;
    fileName?: string | null;
  } | null;
};
