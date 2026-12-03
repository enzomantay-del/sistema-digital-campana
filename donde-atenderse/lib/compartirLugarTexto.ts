export function mensajeCompartirLugarWhatsApp(opciones: {
  nombre: string;
  tipo: string;
  localidad: string;
  direccion?: string;
  urlFicha: string;
}) {
  const { nombre, tipo, localidad, direccion, urlFicha } = opciones;
  const ubicacion = [direccion?.trim(), localidad].filter(Boolean).join(" · ");
  const donde = ubicacion ? ` ${ubicacion}.` : "";
  return `Te comparto la ficha de ${nombre} (${tipo}) en Cercalud.${donde} ${urlFicha}`;
}

export { enlaceWhatsAppCompartir } from "@/lib/compartirProfesionalTexto";