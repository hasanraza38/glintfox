"use client"

import React, { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Terminal, Shield, Cpu, Code2, Layers, Search, Sparkles, ChevronRight, ShoppingCart, Smartphone, Wrench, WrenchIcon } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const PANELS = [
  {
    id: "perf",
    title: "Performance Optimization",
    icon: Cpu,
    desc: "We leverage static site generation (SSG), incremental static regeneration (ISR), and modern asset optimization pipelines tImprove website loading times through optimized code, efficient assets, caching strategies, and performance testing. Deliver faster browsing experiences that reduce friction and keep visitors engaged.o build websites that load in under 1 second.",
    code: `const performance = {
  FCP: "0.2s", // First Contentful Paint
  LCP: "0.5s", // Largest Contentful Paint
  CLS: 0.0,    // Cumulative Layout Shift
  score: 100
};`
  },
  {
    id: "sec",
    title: "Website Revamp & Modernization",
    icon: WrenchIcon,
    desc: "Transform outdated websites through modern design, updated technologies, improved architecture, and enhanced functionality, creating faster, more responsive, and scalable digital experiences aligned with evolving business requirements.",
    code: `const security = {
  ssl: "active",
  headers: "strict-csp",
  injectionGuard: true,
  ddosProtection: "edge-shield"
};`
  },
  {
    id: "cms",
    title: "WordPress Development",
    icon: Layers,
    desc: "Create flexible, easy-to-manage WordPress websites tailored to business requirements. Develop custom themes, functional layouts, and content management experiences that make everyday website updates straightforward.",
    code: `const wordpress = {
  architecture: "Custom Theme",
  cms: "WordPress",
  performance: "Optimized",
  editorAccess: "Full Control"
};`
  },
  {
    id: "seo-opt",
    title: "Search Engine Optimization",
    icon: Search,
    desc: "Build search-friendly website structures with clean code, optimized page elements, responsive layouts, and technical SEO practices. Strengthen discoverability and create a solid foundation for organic visibility.",
    code: `const seo = {
  semanticHTML: "valid-html5",
  jsonLd: "schema-structured",
  sitemapAuto: true,
  robotIndex: "follow"
};`
  },
  {
    id: "ecommerce",
    title: "Shopify & E-Commerce",
    icon: ShoppingCart,
    desc: "Develop conversion-focused online stores with intuitive shopping experiences, secure checkout systems, product management, and payment integrations. Make purchasing simpler while supporting efficient store operations.",
    code: `const ecommerce = {
  platform: "Shopify Plus",
  architecture: "Headless",
  conversionRate: "Optimized",
  payments: "Integrated"
};`
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    icon: Smartphone,
    desc: "Develop mobile applications with intuitive interfaces, reliable functionality, and scalable architecture. Turn business requirements into practical mobile experiences designed to serve users across everyday digital interactions.",
    code: `const mobile = {
  platforms: ["iOS", "Android"],
  frameworks: ["React Native", "Flutter"],
  performance: "Native-like",
  updates: "Over-the-Air"
};`
  }
]

const TECH_STACK = [
  { name: "Next.js 16", type: "Web Framework" },
  { name: "React Native / Flutter", type: "Mobile Apps" },
  { name: "Shopify Plus", type: "E-Commerce" },
  { name: "Tailwind CSS v4", type: "Styling" },
  { name: "WordPress", type: "CMS" },
  { name: "TypeScript", type: "Types" },
  { name: "React 19", type: "UI Library" },
  { name: "GSAP / Motion", type: "Animation" },
  { name: "Node.js", type: "Backend" }
]

export default function WebDevelopmentPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activePanel, setActivePanel] = useState("perf")
  const [typedCode, setTypedCode] = useState("")

  // Interactive Typing Terminal
  useEffect(() => {
    const code = `{
  "agency": "Glintfox",
  "service": "Engineering & Apps",
  "capabilities": ["Web", "Shopify", "Mobile", "CMS"],
  "core_metrics": {
    "speed": "100/100",
    "conversion": "Maximized",
    "scalability": "Infinite"
  },
  "optimization": "Scale_Ready"
}`
    let i = 0
    const interval = setInterval(() => {
      setTypedCode(code.substring(0, i))
      i++
      if (i > code.length) clearInterval(interval)
    }, 25)
    return () => clearInterval(interval)
  }, [])

  // GSAP ScrollTrigger for Sticky Panel Highlight
  useEffect(() => {
    const ctx = gsap.context(() => {
      PANELS.forEach((panel) => {
        ScrollTrigger.create({
          trigger: `#content-${panel.id}`,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => {
            if (self.isActive) {
              setActivePanel(panel.id)
            }
          }
        })
      })
    })

    return () => ctx.revert()
  }, [])

  const handleSidebarClick = (id: string) => {
    document.getElementById(`content-${id}`)?.scrollIntoView({ behavior: "smooth" })
    setActivePanel(id)
  }

  return (
    <div ref={containerRef} className="relative min-h-screen w-full flex flex-col bg-[#0B0D13] text-[#F3F4F6] selection:bg-[#E38900]/20 selection:text-white overflow-x-clip">
      <main className="flex-grow">
        {/* Terminal Ide Hero */}
        <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#E3890008_1px,transparent_1px),linear-gradient(to_bottom,#E3890008_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
            {/* Typographic details */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <Badge variant="dark" className="mb-6 border-[#E38900]/30 bg-[#E38900]/5 text-[#E38900]">
                WEB DEVELOPMENT
              </Badge>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-none text-white font-anton">
                Performance <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #E38900" }}>
                  By Default.
                </span>
              </h1>

              <p className="mt-6 text-sm md:text-base text-gray-400 leading-relaxed font-sans font-semibold max-w-lg">
                From responsive business websites to advanced e-commerce platforms, every solution is built around intuitive usability, seamless functionality, strong security, and reliable performance to support your business growth.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <Button
                  variant="primary"
                  className="bg-[#E38900] text-[#0B0D13] border-[#E38900] hover:bg-transparent hover:text-white"
                  onClick={() => document.getElementById("tech-breakdown")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Inspect Architecture
                </Button>
              </div>
            </div>

            {/* IDE Mockup */}
            <div className="lg:col-span-6 w-full">
              <div className="w-full bg-[#131722] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl">
                {/* Window header */}
                <div className="bg-[#181d2a] border-b border-gray-800 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3.5 h-3.5 rounded-full bg-red-500/80" />
                    <span className="w-3.5 h-3.5 rounded-full bg-yellow-500/80" />
                    <span className="w-3.5 h-3.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs font-bold text-gray-500 font-sans flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#E38900]" /> index.json — Glintfox Config
                  </span>
                  <div className="w-8" />
                </div>
                {/* Code body */}
                <div className="p-6 md:p-8 font-mono text-xs sm:text-sm text-green-400 min-h-[260px] select-none whitespace-pre-wrap leading-relaxed">
                  {typedCode}
                  <span className="animate-pulse bg-[#E38900] w-2 h-4 inline-block ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Sidebar Section */}
        <section  className="relative w-full py-24 md:py-36 bg-[#0E111A] border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Sticky Left Sidebar Outline */}
              <div className="lg:col-span-4 lg:sticky lg:top-32 flex flex-col gap-4">
                <Badge variant="dark" className="w-max border-gray-800 mb-2">Development Capabilities</Badge>
                <h2 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight">
                  What We Build
                </h2>
                <div className="mt-8 flex flex-col gap-2">
                  {PANELS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleSidebarClick(p.id)}
                      className={`text-left py-3 px-5 rounded-2xl border transition-all text-xs font-bold tracking-wider uppercase font-sans flex items-center justify-between cursor-pointer ${activePanel === p.id
                          ? "bg-[#E38900]/10 border-[#E38900] text-[#E38900]"
                          : "border-transparent text-gray-500 hover:text-gray-300"
                        }`}
                    >
                      <span className="flex items-center gap-2">
                        {React.createElement(p.icon, { className: "w-4 h-4" })}
                        {p.title.split(" ")[0]} {p.title.split(" ").slice(1).join(" ")}
                      </span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${activePanel === p.id ? "translate-x-1" : "opacity-0"}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Scrolling Content Cards */}
              <div className="lg:col-span-8 flex flex-col gap-12 pl-0 lg:pl-8">
                {PANELS.map((p) => {
                  const Icon = p.icon
                  return (
                    <div
                      key={p.id}
                      id={`content-${p.id}`}
                      className="p-8 md:p-12 bg-[#131722]/60 border border-gray-800 rounded-3xl flex flex-col gap-6 scroll-mt-32"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#E38900]/10 flex items-center justify-center border border-[#E38900]/20">
                          <Icon className="w-5 h-5 text-[#E38900]" />
                        </div>
                        <h3 className="text-xl md:text-2xl font-black uppercase text-white">
                          {p.title}
                        </h3>
                      </div>
                      <p className="text-gray-400 text-sm md:text-base font-semibold font-sans leading-relaxed">
                        {p.desc}
                      </p>
                      {/* Code Snippet Preview */}
                      <div className="bg-[#0B0D13] rounded-2xl p-5 border border-gray-800 font-mono text-[11px] md:text-xs text-[#E38900]/80 whitespace-pre">
                        {p.code}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Tech Grid */}
        <section id="tech-breakdown" className="relative w-full py-24 md:py-36 bg-[#0B0D13] border-t border-gray-900 overflow-hidden">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="border-gray-800 text-gray-400 mb-4 bg-neutral-900">
                Tech Stack
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
                Modern Stack Architecture
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {TECH_STACK.map((tech, idx) => (
                <div
                  key={idx}
                  className="bg-[#131722] border border-gray-800 rounded-2xl p-6 flex flex-col justify-between group hover:border-[#E38900]/30 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-[#E38900] opacity-60 group-hover:opacity-100 transition-opacity" />
                    <h4 className="font-display font-black text-sm uppercase text-white">
                      {tech.name}
                    </h4>
                  </div>
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider font-sans">
                    {tech.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lighthouse Audit Performance Stats */}
        <section className="relative w-full py-20 bg-[#0E111A] border-t border-gray-900">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full border-4 border-emerald-500 flex items-center justify-center text-emerald-500 font-anton text-2xl font-black shadow-lg shadow-emerald-950/20">
                100
              </div>
              <p className="mt-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans">Performance</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full border-4 border-emerald-500 flex items-center justify-center text-emerald-500 font-anton text-2xl font-black shadow-lg shadow-emerald-950/20">
                100
              </div>
              <p className="mt-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans">Accessibility</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full border-4 border-emerald-500 flex items-center justify-center text-emerald-500 font-anton text-2xl font-black shadow-lg shadow-emerald-950/20">
                100
              </div>
              <p className="mt-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans">Best Practices</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full border-4 border-emerald-500 flex items-center justify-center text-emerald-500 font-anton text-2xl font-black shadow-lg shadow-emerald-950/20">
                100
              </div>
              <p className="mt-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest font-sans">SEO score</p>
            </div>
          </div>
        </section>

        {/* IDE Neon Styled CTA Block */}
        <section className="relative w-full py-28 bg-[#0B0D13] border-t border-gray-900 text-center px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E38900]/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-tight leading-none font-anton">
              Your Next Big Idea <br />
              <span className="text-transparent" style={{ WebkitTextStroke: "1px #E38900" }}>
                Starts Here.
              </span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-gray-400 font-sans max-w-md font-semibold leading-relaxed">
              Have a website in mind or a digital experience to improve? Let's turn your requirements into a powerful, reliable solution built to support your business goals.
            </p>
            <div className="mt-10">
              <Button
                variant="primary"
                className="bg-[#E38900] text-[#0B0D13] border-[#E38900] hover:bg-transparent hover:text-white"
                onClick={() => window.location.href = "/contact"}
              >
                Start Your Project <Code2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
