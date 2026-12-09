import type { Metadata } from "next";
import Link from "next/link";
import { plusJakarta, spaceGrotesk, geistMono } from "@/app/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 — Wesley Junior",
  description: "This page does not exist. / Esta página não existe.",
  robots: { index: false },
};

// Página mostrada quando o endereço não existe (bilíngue, pois não há como saber o idioma)
export default function GlobalNotFound() {
  return (
    <html lang="en" className="dark">
      <body
        className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased bg-[#04040a] text-neutral-100 font-sans`}
      >
        <main className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4">Error 404</p>
          <h1 className="text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white mb-4">
            Shot not found
          </h1>
          <p className="text-neutral-300 mb-1">This page doesn&apos;t exist or was moved.</p>
          <p className="text-neutral-400 mb-10" lang="pt-BR">
            Esta página não existe ou foi movida.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/"
              className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs uppercase tracking-widest font-bold hover:bg-neutral-200 transition-colors"
            >
              Back to portfolio
            </Link>
            <Link
              href="/pt"
              lang="pt-BR"
              className="px-6 py-3 rounded-full border border-neutral-700 text-neutral-200 font-mono text-xs uppercase tracking-widest hover:border-neutral-500 hover:text-white transition-colors"
            >
              Voltar ao portfólio
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
