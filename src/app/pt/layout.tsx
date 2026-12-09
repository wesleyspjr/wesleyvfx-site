import { SiteShell } from "@/components/SiteShell";
import { buildMetadata } from "@/app/seo";

// Versão em português: www.wesleyvfx.com/pt
export const metadata = buildMetadata("pt");

export default function PortugueseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell lang="pt">{children}</SiteShell>;
}
