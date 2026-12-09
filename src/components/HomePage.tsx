"use client";

import { LanguageProvider, type Language } from "@/context/LanguageContext";
import { Starfield } from "@/components/Starfield";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { FilmCreditsCarousel } from "@/components/FilmCreditsCarousel";
import { SelectedProjects } from "@/components/SelectedProjects";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { BrandStrip } from "@/components/BrandStrip";
import { Footer } from "@/components/Footer";

export function HomePage({ lang }: { lang: Language }) {
  return (
    <LanguageProvider lang={lang}>
      <main className="min-h-screen bg-[#04040a] text-neutral-100 flex flex-col selection:bg-neutral-800 selection:text-white relative">
        <Starfield />
        <Navbar />
        <Hero />
        <FilmCreditsCarousel />
        <SelectedProjects />
        <AboutSection />
        <ContactSection />
        <BrandStrip />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
