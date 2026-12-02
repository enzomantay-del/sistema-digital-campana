"use client";

import { useState } from "react";
import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { compartirImagenYEnlaceWhatsApp } from "@/lib/compartirWhatsAppCliente";

type Props = {
  urlImagen: string;
  nombreArchivo: string;
  titulo: string;
  mensaje: string;
  urlFicha: string;
  textoAyuda?: string;
};

export function CompartirFichaWhatsApp({
  urlImagen,
  nombreArchivo,
  titulo,
  mensaje,
  urlFicha,
  textoAyuda = "Cartel con la foto grande, marca Cercalud y enlace a la ficha. Ideal para WhatsApp (chat o estado).",
}: Props) {
  const [estado, setEstado] = useState<"idle" | "compartiendo" | "listo">("idle");
  const [aviso, setAviso] = useState<string | null>(null);

  async function compartir() {
    setEstado("compartiendo");
    setAviso(null);
    try {
      const resultado = await compartirImagenYEnlaceWhatsApp({
        urlImagen,
        nombreArchivo,
        titulo,
        mensaje,
        urlFicha,
      });
      setAviso(resultado.aviso);
      setEstado("listo");
    } catch {
      setAviso("No pudimos preparar la imagen. Probá de nuevo.");
      setEstado("idle");
    }
  }

  return (
    <section className="grid gap-2 rounded-2xl border border-line bg-paper/80 p-4">
      <h2 className="enlace-icono text-lg font-semibold">
        <IconoCercalud nombre="mensaje" size={20} className="shrink-0 text-menta" />
        Compartir ficha
      </h2>
      <p className="text-sm text-muted">{textoAyuda}</p>
      <button type="button" className="boton w-full sm:w-auto" disabled={estado === "compartiendo"} onClick={compartir}>
        {estado === "compartiendo" ? "Preparando imagen…" : "Compartir en WhatsApp"}
      </button>
      {aviso ? <p className="text-sm text-muted">{aviso}</p> : null}
    </section>
  );
}