"use client";

import React, { createContext, useContext, ReactNode } from "react";

export type Language = "en" | "pt";

/*
 * TEXTOS DO SITE (inglês e português).
 * Para mudar uma frase, edite o texto entre aspas no idioma desejado.
 * As duas versões precisam ter as mesmas chaves.
 */
const DICTIONARY = {
  en: {
    nav: {
      reels: "REEL",
      works: "WORKS",
      about: "ABOUT",
      contact: "CONTACT",
      getInTouch: "GET IN TOUCH",
      menu: "Menu",
    },
    hero: {
      role: "VFX COMPOSITOR & MOTION DESIGNER",
      bio: "7+ years in motion design and 3+ years as a Nuke compositor, crafting photorealistic shots and dynamic motion for feature films, global brands, and creative studios.",
      compositingReelTab: "01 // COMPOSITING REEL",
      motionReelTab: "02 // MOTION REEL",
      clickToPlay: "CLICK TO PLAY",
    },
    credits: {
      title: "FILM & SERIES CREDITS",
      imdbLink: "VIEW FULL PROFILE ON IMDb",
    },
    brands: {
      title: "TRUSTED BY GLOBAL BRANDS & STUDIOS",
    },
    works: {
      tag: "CURATED ARCHIVE",
      title: "SELECTED WORKS.",
      preview: "Preview",
    },
    about: {
      tag: "ABOUT",
      title: "BEHIND THE SHOTS.",
      p1: "Hi, I'm Wesley. You know when a visual effect works so well that nobody in the audience suspects the shot was ever touched? That's exactly why I do what I do.",
      p2: "I spent 7+ years in motion design learning rhythm and composition, until I discovered Nuke — and it quickly became my biggest passion. Over the last three years I've brought that eye to feature films like Lear Rex, King Ivory and The Last Rodeo (plus commercial work for Coca-Cola, Disney and MrBeast), handling CG integration, keying and cleanup so everything looks like it was shot that way.",
      p3: "I work from Jundiaí, Brazil, on my own NukeX license, adapt easily to your pipeline and I'm always eager to learn.",
      p4: "If having a responsible, dedicated artist on your team makes sense to you, reach out — let's talk!",
      cta: "LET'S TALK",
      statMotion: "years in motion design",
      statNuke: "years in Nuke compositing",
      statShots: "film & commercial shots delivered",
      tools: "TOOLS",
      studios: "STUDIOS & PRODUCTIONS",
      photoAlt: "Portrait of Wesley Junior",
    },
    contact: {
      title: "LET'S BUILD SOMETHING EXCEPTIONAL.",
      subtitle: "Available for feature films, commercial campaigns, and remote studio bookings worldwide. Reach out directly:",
      copyEmail: "Copy email",
      whatsapp: "MESSAGE ON WHATSAPP",
    },
    modal: {
      openExternal: "OPEN EXTERNAL",
      close: "Close",
    },
    footer: {
      role: "VFX COMPOSITOR & MOTION DESIGNER · BRAZIL / WORLDWIDE",
      resume: "RESUME (PDF)",
      rights: "All rights reserved.",
      contact: "CONTACT",
      links: "ELSEWHERE",
      backToTop: "Back to top",
    },
  },
  pt: {
    nav: {
      reels: "REEL",
      works: "TRABALHOS",
      about: "SOBRE",
      contact: "CONTATO",
      getInTouch: "ENTRAR EM CONTATO",
      menu: "Menu",
    },
    hero: {
      role: "VFX COMPOSITOR & MOTION DESIGNER",
      bio: "7+ anos de motion design e 3+ anos como compositor de Nuke, entregando planos fotorrealistas e motion para longas-metragens, grandes marcas e estúdios criativos.",
      compositingReelTab: "01 // COMPOSITING REEL",
      motionReelTab: "02 // MOTION REEL",
      clickToPlay: "CLIQUE PARA ASSISTIR",
    },
    credits: {
      title: "CRÉDITOS EM CINEMA E SÉRIES",
      imdbLink: "VER PERFIL COMPLETO NO IMDb",
    },
    brands: {
      title: "EXPERIÊNCIA COM MARCAS GLOBAIS E ESTÚDIOS",
    },
    works: {
      tag: "ARQUIVO SELECIONADO",
      title: "TRABALHOS EM DESTAQUE.",
      preview: "Prévia",
    },
    about: {
      tag: "SOBRE",
      title: "POR TRÁS DOS PLANOS.",
      p1: "Oi, eu sou o Wesley. Sabe quando um efeito visual funciona tão bem que ninguém na plateia desconfia que aquela cena foi mexida? É exatamente por isso que eu faço o que faço.",
      p2: "Passei mais de 7 anos no motion design aprendendo sobre ritmo e composição, até que conheci o Nuke e ele logo virou a minha grande paixão. Nos últimos três anos, levei esse olhar para longas como Lear Rex, King Ivory e O Último Rodeio (além de trabalhos de publicidade para Coca-Cola, Disney e MrBeast), cuidando de integração de CG, keys e cleanup para que tudo pareça ter sido filmado daquele jeito.",
      p3: "Trabalho de Jundiaí (SP) com licença própria de NukeX, me adapto ao seu pipeline e estou sempre querendo aprender.",
      p4: "Se ter um profissional responsável e dedicado faz sentido para você, pode me chamar. Vamos conversar!",
      cta: "VAMOS CONVERSAR",
      statMotion: "anos de motion design",
      statNuke: "anos de composição em Nuke",
      statShots: "planos entregues para cinema e publicidade",
      tools: "FERRAMENTAS",
      studios: "ESTÚDIOS E PRODUTORAS",
      photoAlt: "Retrato de Wesley Junior",
    },
    contact: {
      title: "VAMOS CRIAR ALGO EXTRAORDINÁRIO.",
      subtitle: "Disponível para projetos de cinema, publicidade e estúdios. Entre em contato diretamente:",
      copyEmail: "Copiar e-mail",
      whatsapp: "CHAMAR NO WHATSAPP",
    },
    modal: {
      openExternal: "ABRIR FORA DO SITE",
      close: "Fechar",
    },
    footer: {
      role: "VFX COMPOSITOR & MOTION DESIGNER · BRASIL / MUNDO",
      resume: "CURRÍCULO (PDF)",
      rights: "Todos os direitos reservados.",
      contact: "CONTATO",
      links: "REDES",
      backToTop: "Voltar ao topo",
    },
  },
} satisfies Record<Language, unknown>;

type Dictionary = typeof DICTIONARY.en;

interface LanguageContextType {
  lang: Language;
  t: (key: string) => string;
}

/** Endereço de cada idioma: inglês em "/", português em "/pt". */
export const LANGUAGE_PATHS: Record<Language, string> = { en: "/", pt: "/pt" };

/** Salva a escolha (cookie lido em src/proxy.ts) e abre a versão no idioma escolhido. */
export function switchLanguage(lang: Language) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
  window.location.href = LANGUAGE_PATHS[lang] + window.location.hash;
}

function lookup(dict: Dictionary, path: string): string {
  let current: unknown = dict;
  for (const key of path.split(".")) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  t: (key: string) => key,
});

export function LanguageProvider({ lang, children }: { lang: Language; children: ReactNode }) {
  const t = (path: string) => lookup(DICTIONARY[lang], path);

  return (
    <LanguageContext.Provider value={{ lang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
