"use client"

import React, { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Cpu, Maximize, Zap, Sparkles, Layers, Box, Globe } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const ALTERNATING_PANELS = [
  {
    title: "Simulated Physics & Fluid Dynamics",
    tag: "SIMULATION",
    desc: "Liquids in motion, objects colliding, structures falling apart. We create complex physical interactions with carefully controlled simulations, turning intricate movements into realistic, visually striking CGI.",
    image: "",
    video: "/cgi-2.mp4",
    color: "from-fuchsia-500 to-purple-700"
  },
  {
    title: "Photorealistic 3D Product Renders",
    tag: "RENDERING",
    desc: "Transform product concepts into photorealistic CGI visuals with detailed 3D modelling, lifelike textures, realistic reflections, and cinematic lighting that makes every design stand out.",
    image: "",
    video: "/cgi-3.mp4",
    color: "from-pink-500 to-rose-700"
  },
  {
    title: "Character Design & Organic Motion",
    tag: "CHARACTER",
    desc: "From detailed 3D sculpting and character modelling to advanced rigging and expressive animation, every element is crafted to create distinctive characters with believable movement.",
    image: "",
    video: "/cgi-4.mp4",
    color: "from-purple-500 to-indigo-700"
  }
]

const PROCESS_STEPS = [
  { step: "01", name: "Greybox & Layout", desc: "Low-polygon drafts detailing camera movement and timing beats." },
  { step: "02", name: "Texturing & Lighting", desc: "Applying advanced materials, textures, and HDRI lighting frameworks." },
  { step: "03", name: "Final Compute & Compositing", desc: "Rendering multi-pass EXR files and adding cinematic post effects." }
]

export default function CgiAnimationPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const panels = gsap.utils.toArray(".split-panel")
    const ctx = gsap.context(() => {
      panels.forEach((panel: any) => {
        const text = panel.querySelector(".panel-text")
        const img = panel.querySelector(".panel-img")

        gsap.fromTo(text, 
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: panel,
              start: "top 80%",
              toggleActions: "play none none none"
            }
          }
        )

        gsap.fromTo(img, 
          { scale: 0.9, opacity: 0, rotate: -2 },
          {
            scale: 1,
            opacity: 1,
            rotate: 0,
            duration: 1.2,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: panel,
              start: "top 75%",
              toggleActions: "play none none none"
            }
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="relative min-h-screen w-full flex flex-col bg-[#FAF9F6] text-[#0A0A0A] selection:bg-[#7C0170]/30 selection:text-[#0A0A0A] overflow-x-clip">
      <main className="flex-grow">
        {/* Dynamic Typography Hero + Floating Drift Cards */}
        <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6 overflow-hidden">
          {/* Cyber grid bg */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#7C01700d_1px,transparent_1px),linear-gradient(to_bottom,#7C01700d_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-tr from-fuchsia-400/20 to-purple-400/20 blur-[120px] rounded-full pointer-events-none z-0 animate-pulse" />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Text details */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
              <Badge variant="accent" className="mb-6 bg-gradient-to-r from-[#FA95F0] to-[#7C0170] text-white">
                CGI Animation
              </Badge>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-none text-[#0A0A0A]">
                Simulate <br />
                <span className="bg-gradient-to-r from-[#FA95F0] via-[#7C0170] to-[#CD0140] bg-clip-text text-transparent">
                  New Worlds.
                </span>
              </h1>

              <p className="mt-6 text-base md:text-lg text-[#0A0A0A]/70 leading-relaxed font-sans max-w-xl font-semibold">
                High-end 3D motion design, fluid simulations, and visual effects built for digital platforms. We transform abstract technical concepts into photorealistic sensory experiences.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <Button 
                  variant="secondary"
                  className="bg-gradient-to-r from-[#FA95F0] to-[#7C0170] hover:opacity-95 text-white border-none"
                  onClick={() => document.getElementById("panels-showcase")?.scrollIntoView({ behavior: "smooth" })}
                >
                  View Showcase
                </Button>
              </div>
            </div>

            {/* Drifting Floating Cards Deck */}
            <div className="lg:col-span-5 relative h-[400px] flex items-center justify-center md:h-[450px]">
              {/* Drift Card 1 */}
              <motion.div
                animate={{ 
                  y: [0, -18, 0],
                  rotate: [-3, -1, -3]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-64 h-76 bg-white border border-[#0A0A0A]/8 rounded-3xl p-6 shadow-2xl z-20 left-4 top-4"
              >
                <div className="w-full h-40 rounded-2xl overflow-hidden bg-neutral-900 border border-black/5 mb-4">
                  <video src="/cgi-2.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover" />
                </div>
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-[#0A0A0A] flex items-center gap-1">
                  <Box className="w-3.5 h-3.5 text-[#7C0170]" />
                  Fluid Mesh Engine
                </h4>
                <p className="text-[10px] text-[#0A0A0A]/50 mt-1 font-semibold">Realtime particle simulation</p>
              </motion.div>

              {/* Drift Card 2 */}
              <motion.div
                animate={{ 
                  y: [0, 15, 0],
                  rotate: [6, 4, 6]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
                className="absolute w-56 h-64 bg-white border border-[#0A0A0A]/8 rounded-3xl p-5 shadow-2xl z-10 right-4 bottom-4"
              >
                <div className="w-full h-32 rounded-xl overflow-hidden bg-neutral-900 border border-black/5 mb-4">
                  <video src="/cgi-3.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover" />
                </div>
                <h4 className="font-display font-black text-xs uppercase tracking-wider text-[#0A0A0A] flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-[#FA95F0]" />
                  Raytraced Shader
                </h4>
                <p className="text-[10px] text-[#0A0A0A]/50 mt-1 font-semibold">Subsurface scattering v2.4</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Alternating Panels Section */}
        <section id="panels-showcase" className="relative w-full py-24 md:py-36 bg-[#FAF9F6] border-t border-black/5">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-24 md:gap-32">
            {ALTERNATING_PANELS.map((panel, idx) => {
              const isEven = idx % 2 === 0
              return (
                <div 
                  key={idx}
                  className={`split-panel grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Text Container */}
                  <div className={`panel-text lg:col-span-5 flex flex-col items-start ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}>
                    <Badge variant="outline" className="mb-4 border-[#7C0170]/30 text-[#7C0170]">
                      {panel.tag}
                    </Badge>
                    <h3 className="text-3xl md:text-4xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight">
                      {panel.title}
                    </h3>
                    <p className="mt-6 text-sm md:text-base text-[#0A0A0A]/60 leading-relaxed font-sans font-semibold">
                      {panel.desc}
                    </p>
                  </div>

                  {/* Image Container with Dynamic Background Border */}
                  <div className={`panel-img lg:col-span-7 relative ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}>
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-black/5 aspect-[16/10]">
                      {/* Gradient Backdrop Accent */}
                      <div className={`absolute inset-0 bg-gradient-to-tr ${panel.color} opacity-85 z-0`} />
                      {panel.video ? (
                        <video 
                          src={panel.video} 
                          autoPlay 
                          loop 
                          muted 
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      ) : (
                        <img 
                          src={panel.image} 
                          alt="" 
                          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-90 transition-transform duration-700 hover:scale-105"
                        />
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Geometric Node Process Map */}
        <section className="relative w-full py-24 md:py-36 bg-neutral-950 text-white overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#FAF9F6_1px,transparent_1px)] opacity-[0.03] [background-size:32px_32px] pointer-events-none" />

          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
              <Badge variant="dark" className="mb-4 border-[#FAF9F6]/20 bg-neutral-900">
                Pipeline
              </Badge>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
                Our Render Architecture
              </h2>
            </div>

            {/* Steps Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
              {PROCESS_STEPS.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center md:items-start text-center md:text-left relative group">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#FA95F0] to-[#7C0170] flex items-center justify-center text-white font-bold text-lg mb-6 shadow-lg shadow-purple-950/20 group-hover:scale-110 transition-transform">
                    {step.step}
                  </div>
                  <h3 className="font-display font-black text-lg uppercase tracking-wide text-white mb-3">
                    {step.name}
                  </h3>
                  <p className="text-neutral-455 text-xs font-sans leading-relaxed font-semibold">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Floating Bubble Stats */}
        <section className="relative w-full py-20 bg-[#FAF9F6] border-t border-black/5 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-[#0A0A0A]/5 rounded-3xl p-8 shadow-xl flex items-center gap-6 group hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-fuchsia-100 to-purple-100 flex items-center justify-center text-[#7C0170]">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-anton text-3xl font-black tracking-tight text-[#0A0A0A]">
                  24,000+
                </h4>
                <p className="text-[10px] text-[#0A0A0A]/50 uppercase tracking-widest font-bold font-sans">
                  Total Compute Hours
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#0A0A0A]/5 rounded-3xl p-8 shadow-xl flex items-center gap-6 group hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-100 to-rose-100 flex items-center justify-center text-rose-600">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-anton text-3xl font-black tracking-tight text-[#0A0A0A]">
                  4K UHD
                </h4>
                <p className="text-[10px] text-[#0A0A0A]/50 uppercase tracking-widest font-bold font-sans">
                  Standard Resolution Output
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#0A0A0A]/5 rounded-3xl p-8 shadow-xl flex items-center gap-6 group hover:-translate-y-1 transition-transform">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-100 to-indigo-100 flex items-center justify-center text-indigo-650">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-anton text-3xl font-black tracking-tight text-[#0A0A0A]">
                  150+
                </h4>
                <p className="text-[10px] text-[#0A0A0A]/50 uppercase tracking-widest font-bold font-sans">
                  Completed Render Cuts
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Cyber Glassmorphism Block */}
        <section className="relative w-full py-24 md:py-36 bg-[#0A0A0A] overflow-hidden px-6 text-center text-white">
          <div className="absolute inset-0 bg-[radial-gradient(#FAF9F6_1px,transparent_1px)] opacity-[0.03] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-[#7C0170]/30 to-[#FA95F0]/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-white tracking-tight leading-tight">
              Ready to animate your vision?
            </h2>
            <p className="mt-6 text-base md:text-lg text-neutral-400 font-sans max-w-xl font-semibold leading-relaxed">
              Don't limit your branding to physical constraints. Create surreal CGI sequences that differentiate your brand immediately.
            </p>
            <div className="mt-10">
              <Button 
                variant="secondary" 
                className="bg-white text-[#0A0A0A] border-white hover:bg-neutral-100 hover:text-[#0A0A0A]"
                onClick={() => window.location.href = "/contact"}
              >
                Launch Animation Brief <Zap className="w-4 h-4 text-[#7C0170]" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
