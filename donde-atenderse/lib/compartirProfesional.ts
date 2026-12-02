import { urlSitioPublico } from "@/lib/config";

export { enlaceWhatsAppCompartir, mensajeCompartirWhatsApp } from "@/lib/compartirProfesionalTexto";

export function urlFichaProfesional(id: string) {
  return `${urlSitioPublico()}/profesional/${id}`;
}

export function urlImagenCompartirProfesional(id: string) {
  return `${urlSitioPublico()}/api/profesional/${id}/compartir`;
}