import { enlaceWhatsAppCompartir } from "@/lib/compartirProfesionalTexto";

type Opciones = {
  urlImagen: string;
  nombreArchivo: string;
  titulo: string;
  mensaje: string;
  urlFicha: string;
};

async function obtenerImagenCompartir(urlImagen: string, nombreArchivo: string): Promise<File | null> {
  try {
    const res = await fetch(urlImagen, { credentials: "same-origin" });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (blob.size < 500) return null;
    const tipo = blob.type.startsWith("image/") ? blob.type : "image/png";
    return new File([blob], nombreArchivo, { type: tipo });
  } catch {
    return null;
  }
}

export async function compartirImagenYEnlaceWhatsApp({
  urlImagen,
  nombreArchivo,
  titulo,
  mensaje,
  urlFicha,
}: Opciones): Promise<{ modo: "compartido" | "descarga-whatsapp" | "solo-link"; aviso: string | null }> {
  const archivo = await obtenerImagenCompartir(urlImagen, nombreArchivo);

  if (archivo && typeof navigator !== "undefined" && navigator.share) {
    const intentos: ShareData[] = [
      { files: [archivo], title: titulo, text: mensaje },
      { files: [archivo], text: `${titulo}\n${urlFicha}` },
      { files: [archivo] },
    ];
    for (const datos of intentos) {
      if (datos.files && navigator.canShare && !navigator.canShare(datos)) continue;
      try {
        await navigator.share(datos);
        const conTexto = Boolean(datos.text?.includes(urlFicha));
        return {
          modo: "compartido",
          aviso: conTexto ? null : "Elegí WhatsApp. Si falta el texto, pegá el enlace de la ficha.",
        };
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return { modo: "compartido", aviso: null };
        }
      }
    }
  }

  try {
    await navigator.clipboard?.writeText(mensaje);
  } catch {
    /* opcional */
  }

  if (archivo) {
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(archivo);
    enlace.download = nombreArchivo;
    enlace.rel = "noopener";
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 2000);
  }

  window.open(enlaceWhatsAppCompartir(mensaje), "_blank", "noopener,noreferrer");

  return {
    modo: archivo ? "descarga-whatsapp" : "solo-link",
    aviso: archivo
      ? "Se abrió WhatsApp y se descargó el cartel. Adjuntalo al mensaje si hace falta."
      : "Se abrió WhatsApp con el enlace a la ficha (el cartel no se generó esta vez).",
  };
}