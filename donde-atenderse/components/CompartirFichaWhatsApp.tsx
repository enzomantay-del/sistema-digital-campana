"use client";

import { useId, useState } from "react";
import { IconoCompartir } from "@/components/iconos/IconoCompartir";
import { compartirMensajeWhatsApp } from "@/lib/compartirWhatsAppCliente";

type Props = {
  mensaje: string;
};

export function CompartirFichaWhatsApp({ mensaje }: Props) {
  const idTooltip = useId();
  const [estado, setEstado] = useState<"idle" | "compartiendo">("idle");

  function compartir() {
    setEstado("compartiendo");
    try {
      compartirMensajeWhatsApp(mensaje);
    } finally {
      setEstado("idle");
    }
  }

  return (
    <span className="relative inline-flex shrink-0 flex-col items-end gap-1">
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
    </span>
  );
}