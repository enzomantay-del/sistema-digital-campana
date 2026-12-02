export function mensajeCompartirWhatsApp(opciones: {
  nombre: string;
  especialidad: string;
  localidades: string[];
  urlFicha: string;
}) {
  const { nombre, especialidad, localidades, urlFicha } = opciones;
  const donde =
    localidades.length > 0
      ? ` Atiende en ${localidades.slice(0, 3).join(", ")}${localidades.length > 3 ? " y más" : ""}.`
      : "";
  return `Te comparto la ficha de ${nombre}, ${especialidad}, en Cercalud.${donde} Horarios y contacto: ${urlFicha}`;
}

export function enlaceWhatsAppCompartir(mensaje: string) {
  return `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
}