// src/lib/consentimento.ts
//
// Consentimento de cookies de publicidade (Pixel da Meta) — LGPD.
//
// A escolha do visitante fica só no navegador dele (localStorage), com a data
// da decisão. Nada é carregado de terceiros antes de um "Aceitar" explícito;
// "Recusar" tem o mesmo peso visual no aviso. A escolha pode ser revista a
// qualquer momento pelo link "Preferências de cookies" no rodapé, que dispara
// ABRIR_PREFERENCIAS_EVENTO.

export type EscolhaConsentimento = "aceito" | "recusado";

const CHAVE = "peix-consentimento-cookies";
export const CONSENTIMENTO_ALTERADO_EVENTO = "peix:consentimento-alterado";
export const ABRIR_PREFERENCIAS_EVENTO = "peix:abrir-preferencias-cookies";

export function lerConsentimento(): EscolhaConsentimento | null {
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    if (!bruto) return null;
    const dados = JSON.parse(bruto) as { escolha?: string };
    return dados.escolha === "aceito" || dados.escolha === "recusado" ? dados.escolha : null;
  } catch {
    return null;
  }
}

export function gravarConsentimento(escolha: EscolhaConsentimento) {
  try {
    window.localStorage.setItem(
      CHAVE,
      JSON.stringify({ escolha, em: new Date().toISOString() }),
    );
  } catch {
    // Navegação privada ou armazenamento bloqueado: a escolha vale só para esta página.
  }
  window.dispatchEvent(new CustomEvent(CONSENTIMENTO_ALTERADO_EVENTO, { detail: escolha }));
}

export function abrirPreferenciasCookies() {
  window.dispatchEvent(new Event(ABRIR_PREFERENCIAS_EVENTO));
}
