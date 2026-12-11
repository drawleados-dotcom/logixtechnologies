import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { Faq } from "@/components/landing/Faq";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { Nav } from "@/components/landing/Nav";
import {
  AboutLogixa,
  Benefits,
  Contact,
  CtaBand,
  Features,
  HowItWorks,
  WhatIs,
  WhoFor,
} from "@/components/landing/Sections";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <div id="top" />
      <AnnouncementBar />
      <Nav />
      <main id="main">
        <Hero />
        <WhatIs />
        <Benefits />
        <WhoFor />
        <HowItWorks />
        <Features />
        <AboutLogixa />
        <Faq />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
