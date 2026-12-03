# GlintFox MDX Blog System Guide

This project uses a file-based **MDX Blog Management System** built on Next.js App Router, Server Components, `next-mdx-remote/rsc`, and `gray-matter`. All articles live directly in the repository under `content/blogs/`.

---

## 1. How to Create a New Blog Post

1. Create a new `.mdx` file inside `content/blogs/` using a URL-safe slug for the filename:
   ```text
   content/blogs/your-article-slug.mdx
   ```
2. Add the YAML frontmatter block at the top of the file (between `---` delimiters).
3. Write the article body below the frontmatter using standard Markdown/MDX syntax (headings `##` / `###`, lists, GFM tables, blockquotes `>`, links, and images).

---

## 2. Required Frontmatter Fields

Every `.mdx` file in `content/blogs/` must include the following frontmatter fields:

```yaml
---
title: "Your Article Headline"
seoTitle: "Optional Custom Title Tag for Search Engines | GlintFox"
slug: "your-article-slug"
description: "140–160 character SEO meta description summarizing the article for search engines and social sharing."
excerpt: "Short 1–2 sentence summary displayed on the blog listing cards and article header."
coverImage: "/images/blogs/your-article-cover.jpg"
author: "GlintFox Editorial Team"
category: "Digital Strategy"
publishedAt: "2026-03-15"
updatedAt: "2026-03-20"
published: true
featured: false
readTime: "6 min read"
keywords:
  - "primary topic"
  - "secondary topic"
---
```

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | Main `H1` article title shown on the page and cards. |
| `seoTitle` | `string` | Optional | Custom `<title>` and Open Graph title. Falls back to `title` if omitted. |
| `slug` | `string` | Yes | URL slug (letters, numbers, and hyphens only). Should match the `.mdx` filename. |
| `description` | `string` | Yes | Meta description for SEO, Open Graph, Twitter cards, and JSON-LD schema. |
| `excerpt` | `string` | Yes | Short teaser text displayed on `/blog` listing cards and beneath the `H1`. |
| `coverImage` | `string` | Yes | Path to the featured image inside `public/` (e.g., `/images/blogs/example.jpg`). |
| `author` | `string` | Yes | Author or team name displayed in the article metadata and JSON-LD schema. |
| `category` | `string` | Yes | Category label used on badges and for matching related articles. |
| `publishedAt` | `string` | Yes | Publication date in `YYYY-MM-DD` format. Used to sort articles newest first. |
| `updatedAt` | `string` | Yes | Last updated date in `YYYY-MM-DD` format. Used in sitemap `lastModified` and schema. |
| `published` | `boolean` | Yes | Set to `true` to publish publicly, or `false` to keep as a draft. |
| `featured` | `boolean` | Yes | Set to `true` to mark as a featured article (`getFeaturedBlogs()`). |
| `readTime` | `string` | Yes | Estimated reading time (e.g., `"7 min read"`). Auto-estimated if omitted. |
| `keywords` | `string[]` | Yes | Editorial topic tags for internal reference (not rendered as a meta keywords tag). |

---

## 3. How to Add Images

1. Place your cover image and any inline article images inside:
   ```text
   public/images/blogs/
   ```
2. Reference the cover image in frontmatter starting with `/images/blogs/...`:
   ```yaml
   coverImage: "/images/blogs/your-article-cover.jpg"
   ```
3. To embed an image inside the MDX body, use standard Markdown image syntax with descriptive `alt` text:
   ```markdown
   ![Descriptive explanation of the visual](/images/blogs/inline-diagram.png)
   ```
   All inline images are automatically rendered with Next.js `<Image>` optimization and caption styling via `components/blog/mdx-components.tsx`.

---

## 4. How to Publish or Unpublish an Article

- **To publish:** Set `published: true` in the article's frontmatter.
- **To unpublish / save as draft:** Set `published: false`.

When `published: false`:
- The article is excluded from `/blog` listing cards and related post recommendations.
- The article is excluded from `/sitemap.xml` and static pre-generation.
- Navigating directly to `/blog/<slug>` returns a `404 Not Found` response with `noindex, nofollow` robots directives.

---

## 5. How to Change SEO Titles and Descriptions

- **SEO Title:** Add or update `seoTitle` in the frontmatter. If `seoTitle` is omitted, Next.js `generateMetadata()` automatically falls back to `title`.
- **Meta Description:** Update `description` in the frontmatter. This updates `<meta name="description">`, Open Graph `og:description`, Twitter card description, and `BlogPosting` JSON-LD `description`.
- **Base Site URL:** Set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in your `.env.local` and Vercel environment variables so canonical URLs, Open Graph images, JSON-LD, and `sitemap.xml` resolve to your production domain.

---

## 6. How to Manage Categories and Authors

- **Categories:** Set the `category` string in frontmatter (e.g., `"Digital Strategy"`, `"Search & Engineering"`, `"Social & Content"`). The `getRelatedBlogs(currentSlug, category)` helper automatically prioritizes articles sharing the same category (case-insensitive) before filling remaining slots with recent posts.
- **Authors:** Set the `author` string in frontmatter (e.g., `"GlintFox Editorial Team"` or an individual writer's name).

---

## 7. How to Run the Project Locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

- Blog listing page: `http://localhost:3000/blog`
- Individual blog post: `http://localhost:3000/blog/digital-marketing-strategies-2026`
- Dynamic XML sitemap: `http://localhost:3000/sitemap.xml`

To test the production static build locally:

```bash
npm run build
npm run start
```

---

## 8. How Deployment Works on Vercel

Because all blog content is stored as `.mdx` files in the Git repository:

1. Create or edit `.mdx` files in `content/blogs/` and add images to `public/images/blogs/`.
2. Ensure `published: true` is set on articles ready to go live.
3. Commit and push your changes to your GitHub branch connected to Vercel.
4. Vercel automatically runs `next build`, statically generating all published blog pages (`generateStaticParams`), updating dynamic SEO metadata (`generateMetadata`), and regenerating `/sitemap.xml`.

