"use client";

import { useMemo, useState } from "react";
import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { enlaceWhatsAppCompartir, mensajeCompartirWhatsApp } from "@/lib/compartirProfesionalTexto";

type Props = {
  id: string;
  urlFicha: string;
  nombre: string;
  especialidad: string;
  localidades: string[];
};

export function CompartirFichaProfesional({ id, urlFicha, nombre, especialidad, localidades }: Props) {
  const [estado, setEstado] = useState<"idle" | "compartiendo" | "listo">("idle");
  const [aviso, setAviso] = useState<string | null>(null);

  const mensaje = useMemo(
    () =>
      mensajeCompartirWhatsApp({
        nombre,
        especialidad,
        localidades,
        urlFicha,
      }),
    [urlFicha, nombre, especialidad, localidades],
  );

  const urlImagen = `/api/profesional/${id}/compartir`;
  const nombreArchivo = `cercalud-${id}.png`;

  async function compartir() {
    setEstado("compartiendo");
    setAviso(null);
    const enlaceWa = enlaceWhatsAppCompartir(mensaje);

    try {
      const res = await fetch(urlImagen);
      if (!res.ok) throw new Error("imagen");
      const blob = await res.blob();
      const archivo = new File([blob], nombreArchivo, { type: "image/png" });
      const datos: ShareData = { text: mensaje, files: [archivo] };
      if (typeof navigator !== "undefined" && navigator.share && navigator.canShare?.(datos)) {
        await navigator.share(datos);
        setEstado("listo");
        return;
      }
    } catch {
      /* Web Share con archivo no disponible: descarga + WhatsApp */
    }

    try {
      const enlace = document.createElement("a");
      enlace.href = urlImagen;
      enlace.download = nombreArchivo;
      enlace.rel = "noopener";
      document.body.appendChild(enlace);
      enlace.click();
      enlace.remove();
    } catch {
      setAviso("No pudimos bajar la imagen. Probá de nuevo.");
      setEstado("idle");
      return;
    }

    window.open(enlaceWa, "_blank", "noopener,noreferrer");
    setAviso(
      "Se descargó el cartel. En WhatsApp: subilo al estado o adjuntalo en un chat y pegá el mensaje con el enlace.",
    );
    setEstado("listo");
  }

  return (
    <section className="grid gap-2 rounded-2xl border border-line bg-paper/80 p-4">
      <h2 className="enlace-icono text-lg font-semibold">
        <IconoCercalud nombre="mensaje" size={20} className="shrink-0 text-menta" />
        Compartir ficha
      </h2>
      <p className="text-sm text-muted">
        Cartel con marca Cercalud y enlace a la ficha. Ideal para WhatsApp (estado o chat).
      </p>
      <button type="button" className="boton w-full sm:w-auto" disabled={estado === "compartiendo"} onClick={compartir}>
        {estado === "compartiendo" ? "Preparando…" : "Compartir en WhatsApp"}
      </button>
      {aviso ? <p className="text-sm text-muted">{aviso}</p> : null}
    </section>
  );
}