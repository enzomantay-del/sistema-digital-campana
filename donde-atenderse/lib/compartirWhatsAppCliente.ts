import { enlaceWhatsAppCompartir } from "@/lib/compartirProfesionalTexto";

/** Abre WhatsApp con el mensaje (texto + enlace). La vista previa del enlace muestra el cartel. */
export function compartirMensajeWhatsApp(mensaje: string): { aviso: string | null } {
  const enlace = enlaceWhatsAppCompartir(mensaje);
  if (typeof window !== "undefined") {
    window.location.assign(enlace);
  }
  return { aviso: null };
}