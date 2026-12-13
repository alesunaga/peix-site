"use client";

// Link do rodapé que reabre o aviso de cookies para o visitante rever a escolha.

import { abrirPreferenciasCookies } from "@/lib/consentimento";
import { META_PIXEL_ID } from "@/lib/meta-pixel";

export function PreferenciasCookiesLink() {
  if (!META_PIXEL_ID) return null;
  return (
    <button type="button" onClick={abrirPreferenciasCookies} className="hover:text-white">
      Preferências de cookies
    </button>
  );
}
