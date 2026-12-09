import type { Metadata } from "next";
import { PROFILE, SITE_URL } from "@/data/portfolio";
import type { Language } from "@/context/LanguageContext";

const TITLE = "Wesley Junior — VFX Compositor & Motion Designer";

/** Imagem que aparece ao compartilhar o link (WhatsApp, LinkedIn...). 1200x630. */
const SHARE_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: TITLE,
};

const COPY: Record<Language, { description: string; ogDescription: string; locale: string; path: string }> = {
  en: {
    description:
      "Portfolio of Wesley Junior: VFX compositor (Nuke) and motion designer (After Effects) working on feature films, series and global advertising.",
    ogDescription:
      "Nuke compositor (3+ years) and motion designer (7+ years) delivering for feature films, Netflix, Disney+, MrBeast, Coca-Cola and international studios.",
    locale: "en_US",
    path: "/",
  },
  pt: {
    description:
      "Portfólio de Wesley Junior: Compositor de Efeitos Visuais (Nuke) e Motion Designer (After Effects). Atuação em publicidade global e produções de Hollywood.",
    ogDescription:
      "Compositor de Nuke (3+ anos) e motion designer (7+ anos) com entregas para longas-metragens, Netflix, Disney+, MrBeast, Coca-Cola e estúdios internacionais.",
    locale: "pt_BR",
    path: "/pt",
  },
};

/** Endereços de cada idioma, usados no hreflang e no sitemap. */
export const LANGUAGE_ALTERNATES = {
  en: "/",
  "pt-BR": "/pt",
  "x-default": "/",
};

export function buildMetadata(lang: Language): Metadata {
  const c = COPY[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: TITLE,
    description: c.description,
    alternates: {
      canonical: c.path,
      languages: LANGUAGE_ALTERNATES,
    },
    keywords: [
      "Wesley Junior",
      "Wesley VFX",
      "VFX Compositor",
      "Motion Designer",
      "Nuke",
      "After Effects",
      "Compositing Reel",
      "Visual Effects Brazil",
    ],
    openGraph: {
      title: TITLE,
      description: c.ogDescription,
      url: c.path,
      siteName: "Wesley VFX",
      locale: c.locale,
      alternateLocale: lang === "en" ? ["pt_BR"] : ["en_US"],
      type: "website",
      images: [SHARE_IMAGE],
    },
    icons: {
      icon: [
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: c.ogDescription,
      images: [SHARE_IMAGE],
    },
  };
}

// Dados estruturados para o Google entender quem é o dono do site
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  jobTitle: "VFX Compositor & Motion Designer",
  email: `mailto:${PROFILE.contacts.br.email}`,
  address: { "@type": "PostalAddress", addressCountry: "BR" },
  knowsAbout: ["VFX Compositing", "Nuke", "After Effects", "Motion Design"],
  sameAs: [...PROFILE.contacts.socials.map((s) => s.url), PROFILE.imdb.en],
};
