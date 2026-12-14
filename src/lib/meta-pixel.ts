// src/lib/meta-pixel.ts
//
// Pixel da Meta — carregado só depois do consentimento (ver consentimento.ts e
// components/site/MetaPixel.tsx). Sem NEXT_PUBLIC_META_PIXEL_ID definido, nada
// é carregado em hipótese nenhuma.
//
// Eventos enviados: PageView (cada página) e Lead (diagnóstico concluído ou
// formulário de contato enviado). Nunca enviamos nome, e-mail, telefone,
// respostas do diagnóstico ou qualquer dado digitado — só o nome do evento e
// de onde ele veio.

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: Fbq;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let iniciado = false;

/** Injeta o script oficial da Meta e inicializa o Pixel. Idempotente. */
export function carregarMetaPixel() {
  if (!META_PIXEL_ID || typeof window === "undefined") return;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  if (!iniciado) {
    window.fbq("consent", "grant");
    // Desliga os eventos automáticos da Meta (SubscribedButtonClick etc.),
    // que mandariam o texto dos botões clicados, inclusive as respostas do
    // diagnóstico. Só vão os eventos que disparamos de propósito.
    window.fbq("set", "autoConfig", false, META_PIXEL_ID);
    window.fbq("init", META_PIXEL_ID);
    iniciado = true;
  }
}

/** Revoga o consentimento: o Pixel para de enviar e os cookies da Meta são apagados. */
export function revogarMetaPixel() {
  if (typeof window === "undefined") return;
  window.fbq?.("consent", "revoke");
  for (const nome of ["_fbp", "_fbc"]) {
    const dominio = window.location.hostname.replace(/^www\./, "");
    document.cookie = `${nome}=; Max-Age=0; path=/`;
    document.cookie = `${nome}=; Max-Age=0; path=/; domain=.${dominio}`;
  }
}

/** Envia um evento padrão, se o Pixel estiver carregado (ou seja, se houve consentimento). */
export function rastrearMeta(evento: "PageView" | "Lead", parametros?: Record<string, string>) {
  if (typeof window === "undefined" || !window.fbq || !iniciado) return;
  if (parametros) window.fbq("track", evento, parametros);
  else window.fbq("track", evento);
}
