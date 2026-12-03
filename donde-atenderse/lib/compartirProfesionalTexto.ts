export function mensajeCompartirWhatsApp(opciones: {
  nombre: string;
  especialidad: string;
  lugaresAtencion?: string[];
  localidades: string[];
  urlFicha: string;
}) {
  const { nombre, especialidad, lugaresAtencion = [], localidades, urlFicha } = opciones;
  const lista = lugaresAtencion.length > 0 ? lugaresAtencion : localidades;
  const donde =
    lista.length > 0
      ? ` Atiende en ${lista.slice(0, 3).join(", ")}${lista.length > 3 ? " y más" : ""}.`
      : "";
  return `Te comparto la ficha de ${nombre}, ${especialidad}, en Cercalud.${donde} ${urlFicha}`;
}

export function enlaceWhatsAppCompartir(mensaje: string) {
  return `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
}