export function getSiteUrl() {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (explicitUrl) {
    return explicitUrl.replace(/\/$/, "");
  }

  const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

  if (productionUrl) {
    return `https://${productionUrl.replace(/\/$/, "")}`;
  }

  const previewUrl = process.env.VERCEL_URL?.trim();

  if (previewUrl) {
    return `https://${previewUrl.replace(/\/$/, "")}`;
  }

  return "http://127.0.0.1:3003";
}

export function getArticleUrl(slug: string) {
  return `${getSiteUrl()}/articles/${slug}`;
}
