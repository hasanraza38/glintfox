import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { slugifyHeading } from "@/lib/heading-utils";

function extractTextFromNode(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromNode).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextFromNode(node.props.children);
  }
  return "";
}

export const mdxComponents: MDXComponents = {
  h1: ({ children, ...props }) => (
    <h1
      className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-[#0A0A0A] mt-12 mb-6 leading-[1.12]"
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ children, id, ...props }) => {
    const headingText = extractTextFromNode(children);
    const headingId = id || slugifyHeading(headingText);
    return (
      <h2
        id={headingId}
        className="scroll-mt-32 font-display font-black text-2xl sm:text-3xl md:text-[2rem] uppercase tracking-wide text-[#0A0A0A] mt-14 mb-5 pb-3 border-b border-[#0A0A0A]/10 leading-snug"
        {...props}
      >
        {children}
      </h2>
    );
  },
  h3: ({ children, id, ...props }) => {
    const headingText = extractTextFromNode(children);
    const headingId = id || slugifyHeading(headingText);
    return (
      <h3
        id={headingId}
        className="scroll-mt-28 font-display font-bold text-xl sm:text-2xl uppercase tracking-wide text-[#0A0A0A] mt-9 mb-4 leading-snug"
        {...props}
      >
        {children}
      </h3>
    );
  },
  h4: ({ children, ...props }) => (
    <h4
      className="font-display font-bold text-lg sm:text-xl uppercase tracking-wide text-[#0A0A0A] mt-7 mb-3 leading-snug"
      {...props}
    >
      {children}
    </h4>
  ),
  p: ({ children, ...props }) => (
    <p
      className="text-base sm:text-[1.0625rem] text-[#0A0A0A]/80 font-sans leading-[1.85] mb-6"
      {...props}
    >
      {children}
    </p>
  ),
  ul: ({ children, ...props }) => (
    <ul
      className="my-6 ml-6 list-disc space-y-3 text-base sm:text-[1.0625rem] text-[#0A0A0A]/80 font-sans leading-[1.8] marker:text-[#E38900]"
      {...props}
    >
      {children}
    </ul>
  ),
  ol: ({ children, ...props }) => (
    <ol
      className="my-6 ml-6 list-decimal space-y-3 text-base sm:text-[1.0625rem] text-[#0A0A0A]/80 font-sans leading-[1.8] marker:font-bold marker:text-[#E38900]"
      {...props}
    >
      {children}
    </ol>
  ),
  li: ({ children, ...props }) => (
    <li className="pl-1.5 leading-[1.8]" {...props}>
      {children}
    </li>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-8 rounded-r-2xl border-l-4 border-[#E38900] bg-white px-6 py-5 shadow-sm italic text-[#0A0A0A]/85 font-sans text-base sm:text-lg leading-relaxed [&>p]:mb-0"
      {...props}
    >
      {children}
    </blockquote>
  ),
  a: ({ href = "", children, ...props }) => {
    const isInternal = href.startsWith("/") || href.startsWith("#");
    const linkClasses =
      "font-semibold text-[#E38900] underline decoration-[#E38900]/40 underline-offset-4 transition-colors hover:text-[#012874] hover:decoration-[#012874]";

    if (isInternal) {
      return (
        <Link href={href} className={linkClasses}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClasses}
        {...props}
      >
        {children}
      </a>
    );
  },
  img: ({ src, alt }) => {
    if (!src || typeof src !== "string") return null;

    return (
      <span className="my-10 block overflow-hidden rounded-2xl border border-[#0A0A0A]/10 bg-neutral-100 shadow-sm">
        <Image
          src={src}
          alt={alt || "Article illustration"}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 100vw, 960px"
          className="h-auto w-full object-cover"
        />
        {alt && (
          <span className="block border-t border-[#0A0A0A]/5 bg-white px-4 py-2.5 text-center font-mono text-xs text-[#0A0A0A]/55">
            {alt}
          </span>
        )}
      </span>
    );
  },
  table: ({ children, ...props }) => (
    <div className="my-8 w-full overflow-x-auto rounded-2xl border border-[#0A0A0A]/10 bg-white shadow-sm">
      <table
        className="w-full border-collapse text-left font-sans text-sm sm:text-base"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }) => (
    <thead
      className="border-b border-[#0A0A0A]/10 bg-neutral-100/80 font-mono text-xs uppercase tracking-wider text-[#0A0A0A]"
      {...props}
    >
      {children}
    </thead>
  ),
  tbody: ({ children, ...props }) => (
    <tbody className="divide-y divide-[#0A0A0A]/10" {...props}>
      {children}
    </tbody>
  ),
  tr: ({ children, ...props }) => (
    <tr className="transition-colors hover:bg-neutral-50/80" {...props}>
      {children}
    </tr>
  ),
  th: ({ children, ...props }) => (
    <th className="px-4 py-3.5 font-bold text-[#0A0A0A]" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }) => (
    <td className="px-4 py-3.5 text-[#0A0A0A]/80 align-top" {...props}>
      {children}
    </td>
  ),
  strong: ({ children, ...props }) => (
    <strong className="font-bold text-[#0A0A0A]" {...props}>
      {children}
    </strong>
  ),
  em: ({ children, ...props }) => (
    <em className="italic text-[#0A0A0A]/90" {...props}>
      {children}
    </em>
  ),
  hr: (props) => <hr className="my-10 border-[#0A0A0A]/10" {...props} />,
  code: ({ children, ...props }) => (
    <code
      className="rounded-md bg-neutral-200/70 px-1.5 py-0.5 font-mono text-sm text-[#0A0A0A]"
      {...props}
    >
      {children}
    </code>
  ),
  pre: ({ children, ...props }) => (
    <pre
      className="my-6 overflow-x-auto rounded-2xl bg-[#0A0A0A] p-5 font-mono text-sm text-neutral-100 shadow-sm"
      {...props}
    >
      {children}
    </pre>
  ),
};
