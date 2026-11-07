import {
  getPublishedBlogs,
  getBlogBySlug,
  type Blog,
} from "@/lib/blogs";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  author: string;
  content: string;
}

function mapBlogToLegacyPost(blog: Blog): BlogPost {
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    image: blog.coverImage,
    date: blog.publishedAt,
    category: blog.category,
    author: blog.author,
    content: blog.content,
  };
}

export function getAllPosts(): BlogPost[] {
  return getPublishedBlogs().map(mapBlogToLegacyPost);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const blog = getBlogBySlug(slug);
  return blog ? mapBlogToLegacyPost(blog) : undefined;
}
