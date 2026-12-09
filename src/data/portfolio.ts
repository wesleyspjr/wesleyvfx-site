import projectsConfig from "./projectsConfig.json";

export type VideoCompleto = {
  tipo: "youtube" | "vimeo" | "facebook" | "mp4" | "none";
  urlOuId: string;
};

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  /** O que você fez no projeto (uma linha). */
  role: string;
  /** Vídeo curto em loop mostrado no card (MP4 leve, 720p). */
  previewMedia: string;
  /** Imagem estática mostrada antes do vídeo carregar. */
  poster: string;
  videoCompleto: VideoCompleto;
}

export const SITE_URL = "https://www.wesleyvfx.com";

export const PROFILE = {
  name: "Wesley Junior",
  /** Foto da seção "Sobre": coloque o arquivo em public/ e informe o caminho, ex.: "/about.jpg". */
  photo: "" as string,
  imdb: {
    en: "https://www.imdb.com/name/nm15395029/",
    pt: "https://www.imdb.com/pt/name/nm15395029/",
  },
  contacts: {
    intl: {
      email: "home@wesleyvfx.com.br",
    },
    br: {
      email: "contato@wesleyvfx.com.br",
      phone: "+55 11 94249-2876",
      whatsappUrl: "https://wa.me/5511942492876?text=Ol%C3%A1%20Wesley,%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
    },
    socials: [
      { name: "LinkedIn", url: "https://www.linkedin.com/in/wesleyspjr/" },
      { name: "Instagram", url: "https://www.instagram.com/wesleyspjr/" },
      { name: "Vimeo", url: "https://vimeo.com/user203058658" },
      { name: "YouTube", url: "https://www.youtube.com/@DarkStorm131" },
    ],
    resumePdf: {
      en: "/docs/CV_WESLEY_JUNIOR_NUKE_COMPOSITOR_2026.pdf",
      pt: "/docs/CV_WESLEY_JUNIOR_COMPOSITOR_NUKE_2026.pdf",
    },
  },
  reels: {
    compositing: {
      title: "Compositing Reel",
      youtubeId: "YTH5TMSUSeM" as string | undefined,
      vimeoId: undefined as string | undefined,
    },
    motion: {
      title: "Motion Design Reel",
      youtubeId: undefined as string | undefined,
      vimeoId: "963383257" as string | undefined,
    },
  },
};

/**
 * Estúdios e produtoras (seção "Sobre"). Logos padronizados em public/studio-logos/web/
 * (brancos, fundo transparente). "width" equilibra o peso visual entre logos (em px).
 * Para incluir um novo, adicione o arquivo e uma linha aqui.
 */
export const STUDIOS = [
  { name: "Wizard VFX", logo: "/studio-logos/web/wizard-vfx.webp", width: 190 },
  { name: "Miracle Visual Effects", logo: "/studio-logos/web/miracle.webp", width: 155 },
  { name: "Mistika", logo: "/studio-logos/web/mistika.webp", width: 135 },
  { name: "MrBeast", logo: "/studio-logos/web/mrbeast.webp", width: 114 },
  { name: "Bóson Post", logo: "/studio-logos/web/boson-post.webp", width: 100 },
  { name: "Lightfarm Studios", logo: "/studio-logos/web/lightfarm.webp", width: 167 },
  { name: "VFX Hub", logo: "/studio-logos/web/hub-vfx.webp", width: 128 },
  { name: "Ilusion", logo: "/studio-logos/web/ilusion.webp", width: 135 },
];

/** Ferramentas (seção "Sobre"). */
export const TOOLS = ["NukeX", "Mocha", "After Effects", "ACES / OCIO", "EXR pipelines", "ComfyUI"];

/** Poster padrão: /projects/posters/<id>.jpg (pode ser trocado com o campo "poster" no JSON). */
const posterFor = (p: { id: string; poster?: string }) => p.poster || `/projects/posters/${p.id}.jpg`;

// Trabalhos em destaque, lidos de src/data/projectsConfig.json
export const PROJECTS: Project[] = projectsConfig.projetos.map((p) => ({
  id: p.id,
  title: p.titulo,
  client: p.cliente,
  category: p.categoria,
  year: p.ano,
  role: p.funcao,
  previewMedia: p.autoplayMedia,
  poster: posterFor(p),
  videoCompleto: p.videoCompleto as VideoCompleto,
}));
