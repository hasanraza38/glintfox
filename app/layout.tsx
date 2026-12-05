import type { Metadata } from "next";
import { Bricolage_Grotesque, Oswald } from "next/font/google";
import "./globals.css";
import SmokeCursor from "@/components/SmokeCursor";
import SmoothScroll from "@/components/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { SITE_URL } from "@/lib/blogs";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "GlintFox | Digital Marketing Agency in Karachi, Pakistan",
  description:
    "GlintFox is one team for SEO, paid ads, web, branding and cinematic video in Karachi. Get a free growth audit and see where to start.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${bricolage.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-[#E38900]/30 selection:text-foreground">
        <SmoothScroll />
        {/* <Navbar /> */}
        <Header/>
        {children}
        <Footer />
        {/* <SmokeCursor /> */}
      </body>
    </html>
  );
}
