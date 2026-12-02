export function mensajeCompartirLugarWhatsApp(opciones: {
  nombre: string;
  tipo: string;
  localidad: string;
  urlFicha: string;
}) {
  const { nombre, tipo, localidad, urlFicha } = opciones;
  return `Te comparto la ficha de ${nombre} (${tipo}) en ${localidad}, en Cercalud. Horarios y contacto: ${urlFicha}`;
}

export { enlaceWhatsAppCompartir } from "@/lib/compartirProfesionalTexto";