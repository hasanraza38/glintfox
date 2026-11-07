import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://glintfoxbrandcatalyst.com"
).replace(/\/$/, "");

export interface BlogFrontmatter {
  title: string;
  seoTitle?: string;
  ogTitle?: string;
  ogDescription?: string;
  slug: string;
  description: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt?: string;
  author: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  published: boolean;
  featured: boolean;
  readTime: string;
  primaryKeyword?: string;
  keywords: string[];
  tags?: string[];
}

export interface Blog extends BlogFrontmatter {
  content: string;
}

const BLOGS_DIRECTORY = path.join(process.cwd(), "content", "blogs");
const SAFE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/i;

function isValidDateString(value: unknown): value is string {
  if (typeof value !== "string" || value.trim().length === 0) {
    return false;
  }
  const timestamp = Date.parse(value);
  return !Number.isNaN(timestamp);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function sanitizeSlug(slug: string): string | null {
  if (!isNonEmptyString(slug)) {
    return null;
  }
  const trimmed = slug.trim();
  if (!SAFE_SLUG_PATTERN.test(trimmed)) {
    return null;
  }
  return trimmed;
}

function parseBlogFile(filePath: string, fallbackSlug: string): Blog | null {
  try {
    const resolvedPath = path.resolve(filePath);
    const resolvedBaseDir = path.resolve(BLOGS_DIRECTORY);

    // Prevent path traversal outside content/blogs
    if (
      !resolvedPath.startsWith(resolvedBaseDir + path.sep) &&
      resolvedPath !== resolvedBaseDir
    ) {
      return null;
    }

    if (!fs.existsSync(resolvedPath)) {
      return null;
    }

    const rawFile = fs.readFileSync(resolvedPath, "utf8");
    const { data, content } = matter(rawFile);

    const rawSlug = isNonEmptyString(data.slug) ? data.slug.trim() : fallbackSlug;
    const safeSlug = sanitizeSlug(rawSlug);

    if (!safeSlug) {
      console.warn(`[blogs] Invalid slug in "${filePath}". Skipping file.`);
      return null;
    }

    if (
      !isNonEmptyString(data.title) ||
      !isNonEmptyString(data.description) ||
      !isNonEmptyString(data.excerpt) ||
      !isNonEmptyString(data.coverImage) ||
      !isNonEmptyString(data.author) ||
      !isNonEmptyString(data.category) ||
      !isValidDateString(data.publishedAt) ||
      typeof data.published !== "boolean"
    ) {
      console.warn(
        `[blogs] Missing or invalid required frontmatter fields in "${filePath}". Skipping file.`
      );
      return null;
    }

    const updatedAt = isValidDateString(data.updatedAt)
      ? data.updatedAt.trim()
      : data.publishedAt.trim();

    const keywords = Array.isArray(data.keywords)
      ? data.keywords
          .filter((kw): kw is string => isNonEmptyString(kw))
          .map((kw) => kw.trim())
      : [];

    const tags = Array.isArray(data.tags)
      ? data.tags
          .filter((tag): tag is string => isNonEmptyString(tag))
          .map((tag) => tag.trim())
      : undefined;

    const readTime = isNonEmptyString(data.readTime)
      ? data.readTime.trim()
      : estimateReadTime(content);

    return {
      title: data.title.trim(),
      seoTitle: isNonEmptyString(data.seoTitle) ? data.seoTitle.trim() : undefined,
      ogTitle: isNonEmptyString(data.ogTitle) ? data.ogTitle.trim() : undefined,
      ogDescription: isNonEmptyString(data.ogDescription)
        ? data.ogDescription.trim()
        : undefined,
      slug: safeSlug,
      description: data.description.trim(),
      excerpt: data.excerpt.trim(),
      coverImage: data.coverImage.trim(),
      coverImageAlt: isNonEmptyString(data.coverImageAlt)
        ? data.coverImageAlt.trim()
        : undefined,
      author: data.author.trim(),
      category: data.category.trim(),
      publishedAt: data.publishedAt.trim(),
      updatedAt,
      published: Boolean(data.published),
      featured: Boolean(data.featured),
      readTime,
      primaryKeyword: isNonEmptyString(data.primaryKeyword)
        ? data.primaryKeyword.trim()
        : undefined,
      keywords,
      tags,
      content: content.trim(),
    };
  } catch (error) {
    console.error(`[blogs] Error parsing MDX file "${filePath}":`, error);
    return null;
  }
}

function estimateReadTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function sortByPublishedDateDesc(blogs: Blog[]): Blog[] {
  return [...blogs].sort((a, b) => {
    const timeA = Date.parse(a.publishedAt);
    const timeB = Date.parse(b.publishedAt);
    return timeB - timeA;
  });
}

/**
 * Returns all valid MDX blogs (both published and unpublished), sorted by publishedAt newest first.
 */
export function getAllBlogs(): Blog[] {
  try {
    if (!fs.existsSync(BLOGS_DIRECTORY)) {
      return [];
    }

    const entries = fs.readdirSync(BLOGS_DIRECTORY, { withFileTypes: true });
    const blogs: Blog[] = [];

    for (const entry of entries) {
      if (!entry.isFile()) continue;
      if (!entry.name.endsWith(".mdx") && !entry.name.endsWith(".md")) continue;

      const fallbackSlug = entry.name.replace(/\.(mdx|md)$/i, "");
      const fullPath = path.join(BLOGS_DIRECTORY, entry.name);
      const parsed = parseBlogFile(fullPath, fallbackSlug);

      if (parsed) {
        blogs.push(parsed);
      }
    }

    return sortByPublishedDateDesc(blogs);
  } catch (error) {
    console.error("[blogs] Failed to read blogs directory:", error);
    return [];
  }
}

/**
 * Returns only published blogs (`published: true`), sorted by publishedAt newest first.
 */
export function getPublishedBlogs(): Blog[] {
  return getAllBlogs().filter((blog) => blog.published === true);
}

/**
 * Retrieves a single blog by slug.
 * Safely prevents path traversal and handles both filename match and frontmatter slug match.
 */
export function getBlogBySlug(
  slug: string,
  options: { includeUnpublished?: boolean } = {}
): Blog | null {
  const safeSlug = sanitizeSlug(slug);
  if (!safeSlug) {
    return null;
  }

  try {
    if (!fs.existsSync(BLOGS_DIRECTORY)) {
      return null;
    }

    // 1. Direct lookup by filename: content/blogs/<slug>.mdx or .md
    const mdxPath = path.join(BLOGS_DIRECTORY, `${safeSlug}.mdx`);
    const mdPath = path.join(BLOGS_DIRECTORY, `${safeSlug}.md`);

    let blog: Blog | null = null;
    if (fs.existsSync(mdxPath)) {
      blog = parseBlogFile(mdxPath, safeSlug);
    } else if (fs.existsSync(mdPath)) {
      blog = parseBlogFile(mdPath, safeSlug);
    }

    // 2. Fallback: search all blogs if frontmatter slug differs from filename
    if (!blog || blog.slug.toLowerCase() !== safeSlug.toLowerCase()) {
      blog =
        getAllBlogs().find(
          (item) => item.slug.toLowerCase() === safeSlug.toLowerCase()
        ) ?? null;
    }

    if (!blog) {
      return null;
    }

    if (!options.includeUnpublished && !blog.published) {
      return null;
    }

    return blog;
  } catch (error) {
    console.error(`[blogs] Error getting blog for slug "${slug}":`, error);
    return null;
  }
}

/**
 * Returns published blogs marked with `featured: true`, sorted newest first.
 */
export function getFeaturedBlogs(): Blog[] {
  return getPublishedBlogs().filter((blog) => blog.featured === true);
}

/**
 * Returns related published blogs, prioritizing same-category posts and filling with recent posts.
 */
export function getRelatedBlogs(
  currentSlug: string,
  category: string,
  limit = 3
): Blog[] {
  const publishedBlogs = getPublishedBlogs().filter(
    (blog) => blog.slug.toLowerCase() !== currentSlug.toLowerCase()
  );

  const normalizedCategory = category.trim().toLowerCase();

  const sameCategory = publishedBlogs.filter(
    (blog) => blog.category.toLowerCase() === normalizedCategory
  );
  const otherCategories = publishedBlogs.filter(
    (blog) => blog.category.toLowerCase() !== normalizedCategory
  );

  return [...sameCategory, ...otherCategories].slice(0, limit);
}

