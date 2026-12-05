"use client"

import React from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const BTS_ITEMS = [
  {
    image: "/bts-vid/bts-vid-equip2.jpeg",
    title: "Gimbal Stabilization",
    tag: "On Location",
    desc: "Rigorous stabilizer setups capturing high-speed tracking shots, dynamic camera runs, and clean cinematic movement under any conditions.",
    color: "#E38900",
  },
  {
    image: "/bts-vid/bts-vid-equip3.jpeg",
    title: "Studio Rigging",
    tag: "In Studio",
    desc: "Elite ARRI cinema camera packages coupled with heavy-duty studio rigging and professional overhead DMX-controlled light softboxes.",
    color: "#CD0140",
  },
  {
    image: "/bts-vid/bts-vid-equip1.jpeg",
    title: "Post & Monitoring",
    tag: "In Suite",
    desc: "Precise on-set field monitoring with color-calibrated LUTs and modular control panels to guarantee exact grading outcomes.",
    color: "#E38900",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
}

export default function BtsGallery() {
  return (
    <section
      id="bts-gallery"
      className="relative w-full py-24 md:py-36 bg-[#0a0a0a] text-white border-t border-neutral-900 overflow-hidden px-6"
    >
      {/* Background radial ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E38900]/5 blur-[120px] rounded-full pointer-events-none select-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <Badge
            variant="dark"
            className="mb-6 border-neutral-800 bg-neutral-900 text-white font-mono tracking-widest text-[10px] uppercase"
          >
            BEHIND THE SCENES
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight font-anton max-w-2xl">
            PRODUCTION ENVIRONMENT
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-450 font-sans max-w-md font-semibold leading-relaxed">
            Take a look at the equipment, set setups, and high-fidelity monitoring that drives our commercial cinema workflows.
          </p>
        </div>

        {/* Responsive Staggered Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6"
        >
          {BTS_ITEMS.map((item, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{
                y: -8,
                borderColor: item.color,
                boxShadow: `0 15px 35px -15px ${item.color}44`,
              }}
              className="group relative rounded-3xl overflow-hidden bg-neutral-950 border border-neutral-900/60 p-4 transition-all duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-6 bg-neutral-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark color gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />

                {/* Category tag */}
                <span className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-widest bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/10">
                  {item.tag}
                </span>
              </div>

              {/* Text Area */}
              <div className="flex flex-col flex-grow px-2 pb-2">
                <h3 className="font-display font-black text-lg md:text-xl uppercase tracking-wider text-white mb-2 transition-colors duration-300 group-hover:text-white">
                  {item.title}
                </h3>
                <p className="text-neutral-450 font-sans text-xs sm:text-sm leading-relaxed font-semibold">
                  {item.desc}
                </p>
              </div>

              {/* Glowing hover accent line at the bottom */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[3px] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ backgroundColor: item.color }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
