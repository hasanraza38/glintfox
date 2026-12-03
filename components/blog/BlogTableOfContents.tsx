"use client";

import React, { useEffect, useState } from "react";
import { List, ChevronDown } from "lucide-react";
import type { BlogHeading } from "@/lib/heading-utils";

interface BlogTableOfContentsProps {
  headings: BlogHeading[];
}

export default function BlogTableOfContents({
  headings,
}: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const handleScroll = () => {
      const scrollOffset = 160;
      let currentId = headings[0].id;

      for (const heading of headings) {
        const el = document.getElementById(heading.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= scrollOffset) {
            currentId = heading.id;
          } else {
            break;
          }
        }
      }

      setActiveId(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  const scrollToHeading = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -115;
      const y =
        element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveId(id);
      setMobileOpen(false);
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      {/* Mobile / Tablet Collapsible TOC */}
      <div className="lg:hidden mb-10 rounded-2xl border border-[#0A0A0A]/10 bg-white p-4 shadow-sm">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex w-full items-center justify-between text-left"
        >
          <span className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#0A0A0A]">
            <List className="h-4 w-4 text-[#E38900]" />
            Table of Contents ({headings.length})
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#0A0A0A]/60 transition-transform duration-200 ${
              mobileOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {mobileOpen && (
          <nav
            aria-label="Table of contents"
            className="mt-4 border-t border-[#0A0A0A]/10 pt-3"
          >
            <ul className="space-y-2">
              {headings.map((heading) => {
                const isActive = activeId === heading.id;
                return (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      onClick={(e) => scrollToHeading(e, heading.id)}
                      className={`block rounded-lg px-3 py-2 text-xs sm:text-sm font-sans transition-colors ${
                        isActive
                          ? "bg-[#E38900]/10 font-bold text-[#E38900]"
                          : "font-medium text-[#0A0A0A]/70 hover:bg-neutral-100 hover:text-[#0A0A0A]"
                      }`}
                    >
                      {heading.text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>

      {/* Desktop Sticky Sidebar TOC */}
      <aside className="hidden lg:block lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-3xl border border-[#0A0A0A]/10 bg-white p-5 shadow-sm max-h-[calc(100vh-8rem)] overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="mb-3 flex items-center gap-2 border-b border-[#0A0A0A]/10 pb-3">
            <List className="h-4 w-4 text-[#E38900]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0A0A0A]">
              On This Page
            </span>
          </div>

          <nav aria-label="Table of contents">
            <ul className="space-y-1">
              {headings.map((heading) => {
                const isActive = activeId === heading.id;
                return (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      onClick={(e) => scrollToHeading(e, heading.id)}
                      className={`group flex items-start gap-2.5 rounded-xl px-3 py-1.5 text-[12.5px] leading-snug font-sans transition-all duration-200 border-l-2 ${
                        isActive
                          ? "border-[#E38900] bg-[#E38900]/10 font-bold text-[#0A0A0A]"
                          : "border-transparent font-medium text-[#0A0A0A]/65 hover:border-[#0A0A0A]/20 hover:bg-neutral-50 hover:text-[#0A0A0A]"
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#E38900]"
                            : "bg-[#0A0A0A]/20 group-hover:bg-[#0A0A0A]/45"
                        }`}
                      />
                      <span>{heading.text}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

