import { urlSitioPublico } from "@/lib/config";
import { enlaceWhatsApp } from "@/lib/format";
import { enlaceWhatsAppCompartir } from "@/lib/compartirProfesionalTexto";

export function mensajeEntregaAccesoCercalud(input: {
  name: string;
  email: string;
  password: string;
  role: string;
}) {
  const url = `${urlSitioPublico()}/entrar`;
  const rol = input.role === "secretaria" ? "secretaría de tu lugar" : "profesional";
  const pieProfesional =
    input.role === "profesional"
      ? "\n\nSi todavía no ves tu ficha al entrar, avisame: administración la vincula con tu cuenta en unos minutos."
      : "\n\nDesde el panel podés cargar y editar profesionales de tu lugar.";

  return `Hola ${(input.name.split(/\s+/)[0] ?? input.name).trim()}, te paso el acceso a Cercalud (${rol}):

Entrá acá: ${url}
Usuario (correo): ${input.email}
Contraseña: ${input.password}
${pieProfesional}

Cualquier duda, respondé este mensaje.`;
}

export function enlaceEntregaAccesoWhatsApp(whatsapp: string, mensaje: string) {
  const digits = whatsapp.replace(/\D/g, "");
  if (digits.length >= 10) return enlaceWhatsApp(digits, mensaje);
  return enlaceWhatsAppCompartir(mensaje);
}