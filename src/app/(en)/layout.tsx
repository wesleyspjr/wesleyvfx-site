import { SiteShell } from "@/components/SiteShell";
import { buildMetadata } from "@/app/seo";

// Versão em inglês: www.wesleyvfx.com/
export const metadata = buildMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
