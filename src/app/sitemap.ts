import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/portfolio";

const languages = { en: `${SITE_URL}/`, "pt-BR": `${SITE_URL}/pt` };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/pt`, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
  ];
}
