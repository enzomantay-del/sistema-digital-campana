/** Versión del deploy (COMMIT_REF en Netlify) para invalidar vistas previa tras publicar. */
export function estampaDespliegue() {
  return process.env.NEXT_PUBLIC_ESTAMPA_DESPLIEGUE?.trim() || "0";
}

/** Combina deploy + última actualización de la ficha (ms). */
export function versionVistaPrevia(estampaFicha?: number | null) {
  const base = estampaDespliegue();
  if (estampaFicha == null || !Number.isFinite(estampaFicha)) return base;
  return `${base}-${estampaFicha}`;
}

export function urlConVersion(url: string, version: string) {
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}v=${encodeURIComponent(version)}`;
}

/** Enlace de ficha en mensajes de WhatsApp (URL distinta → vista previa sin caché vieja). */
export function urlFichaParaWhatsApp(urlFicha: string, estampaFicha?: number | null) {
  return urlConVersion(urlFicha, versionVistaPrevia(estampaFicha));
}