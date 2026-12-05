"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, Check, Eye, PenTool, LayoutTemplate, Briefcase, Award } from "lucide-react"

const BRAND_WORK = [
  {
    title: "Brand Strategy",
    scope: "Purpose, positioning and personality",
    desc: "Where ideas, research and creative direction come together to establish a clear brand vision and define the thinking behind the identity.",
    image: "/Brand_strategy.jpeg"
  }, 
  {
    title: "Visual Identity",
    scope: "Logos, typography and visual language",
    desc: "Distinctive visual systems that give a brand its own personality, shaping the face and visual language of its identity.",
    image: "/visual_identity.jpeg"
  },
  {
    title: "Brand Experience",
    scope: "Packaging, digital and brand applications",
    desc: "Taking the identity beyond the logo and into every brand interaction, bringing it to life across packaging, digital platforms, and brand applications.",
    image: "/brand_experience.jpeg"
  }
]

const BREAKDOWN_ITEMS = [
  {
    id: "strategy",
    title: "Brand Strategy & Positioning",
    desc: "Understand the brand's purpose, audience, market, competitors, and positioning. Establish a clear strategic foundation that defines what the business stands for and why customers should choose it."
  },
  {
    id: "identity",
    title: "Brand Personality & Direction",
    desc: "Define the brand's character, values, voice, and creative direction. Establish a distinctive personality that shapes how the brand communicates, connects with its audience, and expresses itself."
  },
  {
    id: "collateral",
    title: "Visual Identity Systems",
    desc: "Develop a cohesive visual language through logos, typography, colours, graphic elements, and imagery. Create a recognizable identity that communicates the brand's character across every visual touchpoint."
  },
  {
    id: "guidelines",
    title: "Brand Applications & Guidelines",
    desc: "Bring the identity into everyday use through packaging, stationery, digital assets, and marketing materials. Establish clear guidelines to maintain visual consistency across all brand communications."
  }
]

export default function BrandDesignPage() {
  const [expandedId, setExpandedId] = useState<string | null>("strategy")

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] selection:bg-[#7C0170]/30 selection:text-[#0A0A0A] overflow-x-clip">
      <main className="flex-grow">
        {/* Sticky Sidebar Split Hero */}
        <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Sticky Sidebar */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col items-start">
              <Badge variant="accent" className="mb-6 bg-neutral-900 text-white">
                Branding & Design
              </Badge>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-none text-[#0A0A0A]">
                Create Identity. <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                  Define Difference.
                </span>
              </h1>

              <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/70 leading-relaxed font-sans font-semibold max-w-sm">
               We transform business ideas into distinctive brands through strategic thinking, original creative direction, and purposeful design. Every identity is built to express its own character and stand apart.
              </p>

              <div className="mt-8">
                <Button
                  variant="primary"
                  className="bg-[#0A0A0A] text-white hover:bg-transparent hover:text-[#0A0A0A]"
                  onClick={() => window.location.href = "/contact"}
                >
                  Initiate Design Audit <PenTool className="w-4 h-4 text-[#E38900]" />
                </Button>
              </div>
            </div>

            {/* Right Scrollable Content (Case Studies) */}
            <div className="lg:col-span-7 flex flex-col gap-16 md:gap-24 pl-0 lg:pl-6">
              {BRAND_WORK.map((work, idx) => (
                <div key={idx} className="group flex flex-col">
                  {/* Photo frame */}
                  <div className="w-full aspect-[16/10] rounded-3xl overflow-hidden bg-neutral-100 border border-[#0A0A0A]/5 relative shadow-md">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-6 flex justify-between items-baseline border-b border-[#0A0A0A]/10 pb-4">
                    <h3 className="font-display font-black text-lg sm:text-xl uppercase text-[#0A0A0A]">
                      {work.title}
                    </h3>
                    <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-[#0A0A0A]/40 font-sans uppercase">
                      {work.scope}
                    </span>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm text-[#0A0A0A]/60 leading-relaxed font-sans font-semibold">
                    {work.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Accordion / Expanding Service Breakdown */}
        <section className="relative w-full py-24 md:py-36 bg-neutral-950 text-white overflow-hidden">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="mb-4 border-neutral-800 bg-neutral-900">
                Core Domains
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
                How We Architect Brands
              </h2>
            </div>

            {/* Expanding List Cards */}
            <div className="flex flex-col gap-4">
              {BREAKDOWN_ITEMS.map((item) => {
                const isOpen = expandedId === item.id
                return (
                  <div
                    key={item.id}
                    className="border border-neutral-800 rounded-3xl p-6 md:p-8 bg-neutral-900/60 overflow-hidden cursor-pointer select-none transition-colors duration-300 hover:bg-neutral-900"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-display font-black text-base md:text-xl uppercase text-white tracking-wide flex items-center gap-3">
                        <Check className={`w-5 h-5 transition-transform duration-300 ${isOpen ? "text-[#E38900] scale-110" : "text-neutral-500"}`} />
                        {item.title}
                      </h3>
                      <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#E38900]">
                        {isOpen ? "Collapse" : "Expand"}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-neutral-400 text-xs md:text-sm font-sans leading-relaxed max-w-3xl font-semibold">
                            {item.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Swiss Grid Swiss Stats */}
        <section className="relative w-full bg-[#FAF9F6] border-t border-black/5 py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6 border-l border-r border-[#0A0A0A]/10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#0A0A0A]/10">
            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase font-sans flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#E38900]" /> Portfolio Assets
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-[#0A0A0A]">35+</span>
                <p className="text-[10px] text-[#0A0A0A]/60 font-sans font-bold uppercase mt-1">Identities Registered</p>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase font-sans flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#E38900]" /> Visual Quality
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-[#0A0A0A]">100%</span>
                <p className="text-[10px] text-[#0A0A0A]/60 font-sans font-bold uppercase mt-1">Custom Typography</p>
              </div>
            </div>

            <div className="p-8 flex flex-col justify-between h-44">
              <span className="text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase font-sans flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-[#CD0140]" /> Industry Authority
              </span>
              <div>
                <span className="font-anton text-5xl font-black text-[#0A0A0A]">8.4x</span>
                <p className="text-[10px] text-[#0A0A0A]/60 font-sans font-bold uppercase mt-1">Logo recognition factor</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Minimal Typography Block */}
        <section className="relative w-full py-28 md:py-40 bg-[#FAF9F6] border-t border-black/5 text-center px-6">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            <Badge variant="outline" className="mb-6 border-black/10 text-neutral-600">LET'S CREATE SOMETHING DISTINCTIVE</Badge>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase text-[#0A0A0A] tracking-tighter leading-none">
              Ready to Be Recognized? 
              {/* <span className="text-transparent" style={{ WebkitTextStroke: "1px #0A0A0A" }}>
                LEGACY TODAY.
              </span> */}
            </h2>
            <p className="mt-8 text-sm md:text-base text-[#0A0A0A]/60 font-sans max-w-md font-semibold leading-relaxed">
              Your brand deserves an identity that feels original, communicates with purpose, and stands apart. Let’s build a visual presence that people remember.
            </p>
            <div className="mt-12">
              <Button
                variant="primary"
                className="bg-[#0A0A0A] text-white border-black hover:bg-transparent hover:text-[#0A0A0A]"
                onClick={() => window.location.href = "/contact"}
              >
                Let's Talk <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
