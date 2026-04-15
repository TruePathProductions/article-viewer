# ContentHD

ContentHD is a Next.js App Router publication frontend for reading Hygraph-powered articles, designed to deploy cleanly on Vercel.

## Stack

- Next.js App Router
- Hygraph Content API
- Vercel deployment target

## Hygraph schema

Create an `Article` model in Hygraph with these fields:

- `title` as `Single line text`
- `slug` as `Slug`
- `excerpt` as `Multi line text`
- `contentMarkdown` as `Multi line text`
- `publicationDate` as `DateTime`
- `coverImage` as `Asset`

The app assumes the generated GraphQL operations are:

- `articles`
- `article`

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

- `HYGRAPH_ENDPOINT`
- `HYGRAPH_MUTATION_TOKEN`
- `NEXT_PUBLIC_SITE_URL`

Your token should have permission to:

- query published articles

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Import the project into Vercel.
2. Add `HYGRAPH_ENDPOINT`, `HYGRAPH_MUTATION_TOKEN`, and `NEXT_PUBLIC_SITE_URL` in the Vercel project environment settings.
3. Deploy.

## Notes

- Article bodies are stored in a `contentMarkdown` text field to keep the starter lightweight and easy to extend.
- If you later want rich text blocks, you can swap `contentMarkdown` for a Hygraph Rich Text field and update the mutation payload shape.
- Article pages now ship with canonical metadata, Open Graph tags, JSON-LD schema markup, and sitemap/robots discovery files for SEO.
- This app is intentionally read-only. Article creation and asset uploads should happen in Hygraph or in a separate secured editorial workflow.
