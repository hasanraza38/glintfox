import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock, User, Tag, ArrowRight } from "lucide-react";
import * as motion from "framer-motion/client";
import { Badge } from "@/components/ui/badge";
import BlogContentReveal from "@/components/BlogContentReveal";
import BlogTableOfContents from "@/components/blog/BlogTableOfContents";
import { mdxComponents } from "@/components/blog/mdx-components";
import { extractH2Headings } from "@/lib/heading-utils";
import {
  getBlogBySlug,
  getPublishedBlogs,
  getRelatedBlogs,
  SITE_URL,
} from "@/lib/blogs";

interface SingleBlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const blogs = getPublishedBlogs();
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: SingleBlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug, { includeUnpublished: true });

  if (!blog || !blog.published) {
    return {
      title: "Article Not Found | GlintFox",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const seoTitle = blog.seoTitle || blog.title;
  const seoDescription = blog.description || blog.excerpt;
  const ogTitle = blog.ogTitle || seoTitle;
  const ogDescription = blog.ogDescription || seoDescription;
  const imageAlt = blog.coverImageAlt || blog.title;
  const canonicalUrl = `${SITE_URL}/blog/${blog.slug}`;
  const ogImageUrl = blog.coverImage.startsWith("http")
    ? blog.coverImage
    : `${SITE_URL}${blog.coverImage}`;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: "GlintFox",
      type: "article",
      publishedTime: new Date(blog.publishedAt).toISOString(),
      modifiedTime: new Date(blog.updatedAt || blog.publishedAt).toISOString(),
      authors: [blog.author],
      section: blog.category,
      tags: blog.tags,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function SingleBlogPage({ params }: SingleBlogPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogs(post.slug, post.category, 3);
  const headings = extractH2Headings(post.content);
  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const fullImageUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description || post.excerpt,
    image: [fullImageUrl],
    datePublished: new Date(post.publishedAt).toISOString(),
    dateModified: new Date(post.updatedAt || post.publishedAt).toISOString(),
    author: {
      "@type": "Organization",
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "GlintFox",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logoblack.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const safeJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] selection:bg-[#E38900]/30 selection:text-[#0A0A0A] overflow-x-clip">
      <script type="application/ld+json">{safeJsonLd}</script>

      {/* Background Subtle Cyber grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a03_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      <main className="flex-grow pt-28 md:pt-36 pb-24 md:pb-36 relative z-10 px-6 lg:px-10">
        <div className="max-w-[1440px] mx-auto">
          {/* Back Button */}
          <div className="mb-8 md:mb-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#0a0a0a]/60 hover:text-[#E38900] transition-colors uppercase group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Journal
            </Link>
          </div>

          {/* Header Section */}
          <header className="flex flex-col mb-12 md:mb-16">
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <Badge
                variant="outline"
                className="border-black/10 text-[#0a0a0a]/70 font-mono tracking-wider text-[10px] uppercase px-3 py-1.5 bg-white flex items-center gap-1.5"
              >
                <Tag className="w-3.5 h-3.5" />
                {post.category}
              </Badge>
              <span className="text-[11px] text-[#0a0a0a]/55 font-mono tracking-wider uppercase flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <time dateTime={post.publishedAt}>
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </span>
              <span className="text-[11px] text-[#0a0a0a]/55 font-mono tracking-wider uppercase flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
              <span className="text-[11px] text-[#0a0a0a]/55 font-mono tracking-wider uppercase flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {post.author}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-[#0A0A0A] leading-[1.1] font-anton max-w-6xl mb-6">
              {post.title}
            </h1>

            <p className="text-lg md:text-xl text-[#0a0a0a]/70 font-sans font-medium max-w-4xl leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          {/* Featured Image */}
          <div className="w-full aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden bg-neutral-100 border border-black/5 relative mb-14 md:mb-20 shadow-sm">
            <Image
              src={post.coverImage}
              alt={post.coverImageAlt || post.title}
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover"
            />
          </div>

          {/* Sidebar + Wide Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 items-start mb-24 md:mb-32">
            {headings.length > 0 && (
              <div className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28">
                <BlogTableOfContents headings={headings} />
              </div>
            )}

            <article
              className={
                headings.length > 0
                  ? "lg:col-span-8 xl:col-span-9 min-w-0"
                  : "lg:col-span-12 max-w-5xl mx-auto w-full min-w-0"
              }
            >
              <BlogContentReveal>
                <div className="prose prose-neutral prose-lg max-w-none [&>*:first-child]:mt-0">
                  <MDXRemote
                    source={post.content}
                    components={mdxComponents}
                    options={{
                      mdxOptions: {
                        remarkPlugins: [remarkGfm],
                      },
                    }}
                  />
                </div>
              </BlogContentReveal>

              {post.tags && post.tags.length > 0 && (
                <div className="mt-14 pt-8 border-t border-[#0a0a0a]/10 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#0a0a0a]/50 mr-2">
                    Tags:
                  </span>
                  {post.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="border-black/10 text-[#0a0a0a]/70 font-mono tracking-wider text-[10px] uppercase px-3 py-1 bg-white"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </article>
          </div>

          {/* Related Posts Section */}
          {relatedPosts.length > 0 && (
            <section
              aria-labelledby="related-articles-heading"
              className="border-t border-[#0a0a0a]/10 pt-16 md:pt-24"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <h2
                    id="related-articles-heading"
                    className="text-3xl md:text-4xl font-black uppercase tracking-tight text-[#0A0A0A] font-anton"
                  >
                    More <span className="text-[#E38900]">Insights</span>
                  </h2>
                  <p className="mt-2 text-sm text-[#0a0a0a]/60 font-sans font-semibold">
                    Continue reading our latest publications.
                  </p>
                </div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#0a0a0a] hover:text-[#E38900] transition-colors uppercase group"
                >
                  View All Posts
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/blog/${relatedPost.slug}`}
                    className="group flex"
                  >
                    <motion.div
                      whileHover={{
                        y: -8,
                        borderColor: "#E38900",
                        boxShadow: "0 15px 35px -15px rgba(0, 186, 245, 0.2)",
                      }}
                      className="w-full bg-white border border-[#0a0a0a]/5 rounded-3xl p-6 transition-all duration-300 relative flex flex-col justify-between overflow-hidden shadow-sm"
                    >
                      <div>
                        {/* Image Frame */}
                        <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-neutral-50 border border-black/5 relative mb-6">
                          <Image
                            src={relatedPost.coverImage}
                            alt={relatedPost.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        </div>

                        <div className="flex items-center gap-2 mb-3">
                          <Badge
                            variant="outline"
                            className="border-black/5 text-[#0a0a0a]/55 font-mono tracking-wider text-[9px] uppercase px-2 py-0.5 bg-neutral-50/50"
                          >
                            {relatedPost.category}
                          </Badge>
                          <span className="text-[10px] text-[#0a0a0a]/45 font-mono uppercase">
                            {relatedPost.readTime}
                          </span>
                        </div>

                        {/* Title & Excerpt */}
                        <h3 className="font-display font-black text-lg uppercase tracking-wide text-[#0A0A0A] group-hover:text-[#E38900] transition-colors duration-300 mb-2 leading-snug">
                          {relatedPost.title}
                        </h3>
                        <p className="text-[#0a0a0a]/65 text-xs font-sans leading-relaxed font-medium mb-6 line-clamp-2">
                          {relatedPost.excerpt}
                        </p>
                      </div>

                      {/* Bottom Action */}
                      <div className="flex items-center justify-between pt-4 border-t border-[#0a0a0a]/5">
                        <span className="text-[10px] font-bold tracking-widest text-[#0a0a0a]/40 group-hover:text-[#E38900] transition-colors uppercase">
                          Read Article
                        </span>
                        <motion.div className="w-8 h-8 rounded-full border border-black/5 flex items-center justify-center bg-neutral-50 group-hover:bg-[#E38900] group-hover:border-[#E38900] transition-all duration-300">
                          <ArrowRight className="w-4 h-4 text-[#0a0a0a]/60 group-hover:text-white transition-colors" />
                        </motion.div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
