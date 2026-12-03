"use client";

import { useId, useState } from "react";
import { IconoCompartir } from "@/components/iconos/IconoCompartir";
import { compartirImagenYEnlaceWhatsApp } from "@/lib/compartirWhatsAppCliente";

type Props = {
  urlImagen: string;
  nombreArchivo: string;
  titulo: string;
  mensaje: string;
  urlFicha: string;
};

export function CompartirFichaWhatsApp({
  urlImagen,
  nombreArchivo,
  titulo,
  mensaje,
  urlFicha,
}: Props) {
  const idTooltip = useId();
  const [estado, setEstado] = useState<"idle" | "compartiendo">("idle");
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
    } finally {
      setEstado("idle");
    }
  }

  return (
    <span className="relative inline-flex shrink-0 flex-col items-start gap-1 sm:items-end">
      <button
        type="button"
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-muted shadow-sm transition hover:border-menta/50 hover:text-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
        aria-labelledby={idTooltip}
        aria-busy={estado === "compartiendo"}
        disabled={estado === "compartiendo"}
        onClick={compartir}
      >
        <IconoCompartir size={18} className={estado === "compartiendo" ? "animate-pulse" : undefined} />
        <span id={idTooltip} className="sr-only">
          Compartir esta ficha en WhatsApp (no es para pedir turno)
        </span>
      </button>
      {aviso ? (
        <span
          role="status"
          className="absolute right-0 top-full z-10 mt-1 w-max max-w-[min(16rem,calc(100vw-2rem))] rounded-lg border border-line bg-white px-2 py-1 text-left text-xs text-muted shadow-sm sm:max-w-[14rem]"
        >
          {aviso}
        </span>
      ) : null}
    </span>
  );
}