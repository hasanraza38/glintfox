import type { MetadataRoute } from "next";
import { getPublishedBlogs, SITE_URL } from "@/lib/blogs";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/cinematography", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/cgi-animation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/brand-design", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/web-development", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/pr-management", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/social-media", changeFrequency: "monthly", priority: 0.8 },
  { path: "/services/dvc-marketing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/our-story", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const seenUrls = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    const url = `${SITE_URL}${route.path}`;
    if (!seenUrls.has(url)) {
      seenUrls.add(url);
      entries.push({
        url,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    }
  }

  const publishedBlogs = getPublishedBlogs();

  for (const blog of publishedBlogs) {
    const url = `${SITE_URL}/blog/${blog.slug}`;
    if (!seenUrls.has(url)) {
      seenUrls.add(url);
      entries.push({
        url,
        lastModified: new Date(blog.updatedAt || blog.publishedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}

