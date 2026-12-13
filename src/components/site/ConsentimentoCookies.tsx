"use client";

// src/components/site/ConsentimentoCookies.tsx
//
// Aviso de cookies (LGPD). Aparece na primeira visita e sempre que o
// visitante clica em "Preferências de cookies" no rodapé. "Aceitar" e
// "Recusar" têm o mesmo peso visual; sem resposta, nada de publicidade é
// carregado. Não aparece no Painel Admin nem quando o Pixel não está
// configurado (sem NEXT_PUBLIC_META_PIXEL_ID não há o que consentir).

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ABRIR_PREFERENCIAS_EVENTO,
  gravarConsentimento,
  lerConsentimento,
  type EscolhaConsentimento,
} from "@/lib/consentimento";
import { META_PIXEL_ID } from "@/lib/meta-pixel";

export function ConsentimentoCookies() {
  const pathname = usePathname();
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    if (!META_PIXEL_ID) return;
    if (lerConsentimento() === null) setVisivel(true);
    const abrir = () => setVisivel(true);
    window.addEventListener(ABRIR_PREFERENCIAS_EVENTO, abrir);
    return () => window.removeEventListener(ABRIR_PREFERENCIAS_EVENTO, abrir);
  }, []);

  if (!visivel || pathname.startsWith("/admin")) return null;

  function escolher(escolha: EscolhaConsentimento) {
    gravarConsentimento(escolha);
    setVisivel(false);
  }

  return (
    <section
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-6"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-2xl border border-white/10 bg-[#0b0a1a]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-md sm:flex-row sm:items-center sm:gap-6 sm:p-5">
        <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
          Usamos cookies da Meta para medir nossas campanhas e mostrar anúncios do PEIx a quem
          visitou o site, só se você aceitar. O que você digita nos formulários não vai para a
          Meta.{" "}
          <Link href="/politica-de-privacidade#cookies" className="text-indigo-400 underline hover:text-indigo-300">
            Saiba mais
          </Link>
        </p>
        <div className="flex shrink-0 gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => escolher("recusado")}
            className="flex-1 rounded-xl border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-slate-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:flex-none"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => escolher("aceito")}
            className="flex-1 rounded-xl border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-slate-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:flex-none"
          >
            Aceitar
          </button>
        </div>
      </div>
    </section>
  );
}
