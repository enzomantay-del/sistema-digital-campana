import { urlSitioPublico } from "@/lib/config";
import { urlConVersion, versionVistaPrevia } from "@/lib/estampaCompartir";
import { rutaImagenCompartirProfesional as rutaImagenCompartirProfesionalRelativa } from "@/lib/rutasCompartir";

export { rutaImagenCompartirProfesional } from "@/lib/rutasCompartir";

export { enlaceWhatsAppCompartir, mensajeCompartirWhatsApp } from "@/lib/compartirProfesionalTexto";

export function urlFichaProfesional(id: string) {
  return `${urlSitioPublico()}/profesional/${id}`;
}

export function urlImagenCompartirProfesional(id: string, estampaFicha?: number | null) {
  return `${urlSitioPublico()}${rutaImagenCompartirProfesionalRelativa(id, estampaFicha)}`;
}

/** Vista previa al pegar el link (foto grande en horizontal). */
export function urlVistaPreviaProfesional(id: string, estampaFicha?: number | null) {
  const base = `${urlSitioPublico()}/api/profesional/${id}/opengraph`;
  const version = versionVistaPrevia(estampaFicha);
  return urlConVersion(base, version);
}