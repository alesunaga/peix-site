"use client";

// src/components/site/MetaPixel.tsx
//
// Liga o Pixel da Meta só quando o visitante aceitou os cookies de
// publicidade (ver ConsentimentoCookies.tsx) e envia um PageView a cada
// navegação. Fora do Painel Admin. Sem consentimento, não carrega nada.

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  CONSENTIMENTO_ALTERADO_EVENTO,
  lerConsentimento,
  type EscolhaConsentimento,
} from "@/lib/consentimento";
import { META_PIXEL_ID, carregarMetaPixel, rastrearMeta, revogarMetaPixel } from "@/lib/meta-pixel";

export function MetaPixel() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [escolha, setEscolha] = useState<EscolhaConsentimento | null>(null);

  useEffect(() => {
    setEscolha(lerConsentimento());
    function aoAlterar(evento: Event) {
      setEscolha((evento as CustomEvent<EscolhaConsentimento>).detail);
    }
    window.addEventListener(CONSENTIMENTO_ALTERADO_EVENTO, aoAlterar);
    return () => window.removeEventListener(CONSENTIMENTO_ALTERADO_EVENTO, aoAlterar);
  }, []);

  useEffect(() => {
    if (escolha === "recusado") revogarMetaPixel();
  }, [escolha]);

  useEffect(() => {
    if (!META_PIXEL_ID || escolha !== "aceito") return;
    if (pathname.startsWith("/admin")) return;
    carregarMetaPixel();
    rastrearMeta("PageView");
  }, [escolha, pathname, searchParams]);

  return null;
}
