import { urlSitioPublico } from "@/lib/config";

export function urlFichaLugar(id: string) {
  return `${urlSitioPublico()}/lugar/${id}`;
}

export function urlImagenCompartirLugar(id: string) {
  return `${urlSitioPublico()}/api/lugar/${id}/compartir`;
}

export function urlVistaPreviaLugar(id: string) {
  return `${urlSitioPublico()}/api/lugar/${id}/opengraph`;
}