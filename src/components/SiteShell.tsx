import { Analytics } from "@vercel/analytics/next";
import { plusJakarta, spaceGrotesk, geistMono } from "@/app/fonts";
import { personJsonLd } from "@/app/seo";
import type { Language } from "@/context/LanguageContext";
import "@/app/globals.css";

const HTML_LANG: Record<Language, string> = { en: "en", pt: "pt-BR" };

/** Estrutura <html>/<body> compartilhada pelas versões em inglês (/) e português (/pt). */
export function SiteShell({ lang, children }: { lang: Language; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[lang]} className="scroll-smooth dark">
      <body
        className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased bg-[#080808] text-neutral-100 min-h-screen selection:bg-white selection:text-black font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
