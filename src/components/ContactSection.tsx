"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";
import { Mail, MessageSquare, Copy, Check, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { lang, t } = useLanguage();

  const isPt = lang === "pt";
  const targetEmail = isPt ? PROFILE.contacts.br.email : PROFILE.contacts.intl.email;
  const linkedin = PROFILE.contacts.socials.find((s) => s.name === "LinkedIn")!;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(targetEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sem permissão de clipboard: o link de e-mail continua funcionando.
    }
  };

  return (
    <section id="contact" className="py-28 max-w-4xl mx-auto px-4 sm:px-6 relative overflow-hidden">
      <div className="relative z-10">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white uppercase mb-4">
            {t("contact.title")}
          </h2>
          <p className="max-w-xl text-neutral-400 text-sm sm:text-base leading-relaxed">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-neutral-950/90 border border-neutral-800 shadow-2xl flex flex-col items-center text-center">
          {/* E-mail: clique abre o app de e-mail; botão ao lado copia */}
          <div className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-neutral-900/80 border border-neutral-800 w-full max-w-md">
            <a
              href={`mailto:${targetEmail}`}
              className="flex items-center gap-3 min-w-0 flex-1 px-2 py-2 rounded-xl hover:bg-neutral-800/60 transition-colors"
            >
              <Mail className="w-5 h-5 shrink-0 text-emerald-400" />
              <span className="font-mono text-sm sm:text-base text-white font-medium truncate underline-offset-4 hover:underline">
                {targetEmail}
              </span>
            </a>
            <button
              type="button"
              onClick={copyToClipboard}
              className="shrink-0 p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
              title={t("contact.copyEmail")}
              aria-label={t("contact.copyEmail")}
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* WhatsApp (Brasil) e LinkedIn */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3 w-full max-w-md mt-4">
            {isPt && (
              <a
                href={PROFILE.contacts.br.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2.5 py-4 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-mono tracking-widest transition-all font-bold shadow-lg shadow-emerald-950/40"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                {t("contact.whatsapp")}
              </a>
            )}
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2.5 py-4 px-4 rounded-2xl bg-[#0a66c2] hover:bg-[#1877d6] text-white text-xs font-mono tracking-widest transition-all font-bold"
            >
              LINKEDIN
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          {isPt && (
            <p className="mt-3 font-mono text-xs text-neutral-400">{PROFILE.contacts.br.phone}</p>
          )}
        </div>
      </div>
    </section>
  );
}
