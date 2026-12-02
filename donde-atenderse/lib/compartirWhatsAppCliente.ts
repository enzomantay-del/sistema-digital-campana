import { enlaceWhatsAppCompartir } from "@/lib/compartirProfesionalTexto";

type Opciones = {
  urlImagen: string;
  nombreArchivo: string;
  titulo: string;
  mensaje: string;
  urlFicha: string;
};

export async function compartirImagenYEnlaceWhatsApp({
  urlImagen,
  nombreArchivo,
  titulo,
  mensaje,
  urlFicha,
}: Opciones): Promise<{ modo: "compartido" | "descarga-whatsapp"; aviso: string | null }> {
  const res = await fetch(urlImagen);
  if (!res.ok) throw new Error("imagen");
  const blob = await res.blob();
  const archivo = new File([blob], nombreArchivo, { type: "image/png" });

  const intentos: ShareData[] = [
    { files: [archivo], title: titulo, text: mensaje },
    { files: [archivo], text: `${titulo}\n${urlFicha}` },
    { files: [archivo] },
  ];

  if (typeof navigator !== "undefined" && navigator.share) {
    for (const datos of intentos) {
      if (datos.files && navigator.canShare && !navigator.canShare(datos)) continue;
      try {
        await navigator.share(datos);
        const conTexto = Boolean(datos.text?.includes(urlFicha));
        return {
          modo: "compartido",
          aviso: conTexto
            ? null
            : "Elegí WhatsApp y, si hace falta, pegá el enlace que quedó en el portapapeles.",
        };
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return { modo: "compartido", aviso: null };
        }
      }
    }
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(mensaje);
    }
  } catch {
    /* clipboard opcional */
  }

  const enlace = document.createElement("a");
  enlace.href = urlImagen;
  enlace.download = nombreArchivo;
  enlace.rel = "noopener";
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();

  window.open(enlaceWhatsAppCompartir(mensaje), "_blank", "noopener,noreferrer");

  return {
    modo: "descarga-whatsapp",
    aviso:
      "Se descargó la imagen grande de la ficha y se abrió WhatsApp con el enlace. Adjuntá la imagen al chat o al estado (el enlace también quedó copiado).",
  };
}