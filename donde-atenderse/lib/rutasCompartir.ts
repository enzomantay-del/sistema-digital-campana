import { urlConVersion, versionVistaPrevia } from "@/lib/estampaCompartir";

/** Rutas relativas (seguras para componentes cliente). */

export function rutaImagenCompartirProfesional(id: string, estampaFicha?: number | null) {
  return urlConVersion(`/api/profesional/${id}/compartir`, versionVistaPrevia(estampaFicha));
}

export function rutaImagenCompartirLugar(id: string, estampaFicha?: number | null) {
  return urlConVersion(`/api/lugar/${id}/compartir`, versionVistaPrevia(estampaFicha));
}