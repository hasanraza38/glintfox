import React from "react"
import type { Metadata } from "next"
import { Services } from "@/components/Services"
import { FeaturedWork } from "@/components/FeaturedWork"
import { WhyUs } from "@/components/WhyUs"
import { Testimonials } from "@/components/Testimonials"
import { ContactBanner } from "@/components/ContactBanner"
import Hero from "@/components/Hero"
import Carousel from "@/components/Carousel"
import ScrollImageExpand from "@/components/ScrollImageExpand"
import ScrollTextReveal from "@/components/ScrollTextReveal"
import { BrandLogos } from "@/components/BrandLogos"
import { BrandLogosColored } from "@/components/BrandLogosColored"
import Hero2 from "@/components/home/Hero2"

export const metadata: Metadata = {
  title: "GlintFox | Digital Marketing Agency in Karachi, Pakistan",
  description:
    "GlintFox is one team for SEO, paid ads, web, branding and cinematic video in Karachi. Get a free growth audit and see where to start.",
}

export default function Home() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-background text-foreground selection:bg-[#E38900]/30 selection:text-foreground overflow-x-clip">
      {/* Main Sections */}
      <main className="flex-grow">

        {/* Hero Section */}
        {/* <Hero /> */}
<Hero2/>

        {/* Brand Logos Marquee */}
        <BrandLogos />
        {/* <BrandLogosColored /> */}

        {/* original section left intact in codebase but replaced here by user request */}

        {/* Services Section */}
        <Services />

        {/* Scroll-driven Text Highlight Section */}
        <ScrollTextReveal />
        {/* <ScrollImageExpand /> */}


        {/* Carousel Section */}
        <Carousel />

        {/* Featured Case Studies */}
        <FeaturedWork />

        {/* Why Us Section */}
        <WhyUs />

        {/* Testimonials Slider */}
        <Testimonials />

        {/* Interactive Contact Banner */}
        <ContactBanner />
        
      </main>
    </div>
  )
}