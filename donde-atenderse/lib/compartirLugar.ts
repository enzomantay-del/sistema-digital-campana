import { urlSitioPublico } from "@/lib/config";
import { urlConVersion, versionVistaPrevia } from "@/lib/estampaCompartir";
import { rutaImagenCompartirLugar as rutaImagenCompartirLugarRelativa } from "@/lib/rutasCompartir";

export { rutaImagenCompartirLugar } from "@/lib/rutasCompartir";

export function urlFichaLugar(id: string) {
  return `${urlSitioPublico()}/lugar/${id}`;
}

export function urlImagenCompartirLugar(id: string, estampaFicha?: number | null) {
  return `${urlSitioPublico()}${rutaImagenCompartirLugarRelativa(id, estampaFicha)}`;
}

export function urlVistaPreviaLugar(id: string, estampaFicha?: number | null) {
  const base = `${urlSitioPublico()}/api/lugar/${id}/opengraph`;
  return urlConVersion(base, versionVistaPrevia(estampaFicha));
}