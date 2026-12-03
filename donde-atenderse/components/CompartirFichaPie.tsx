import type { ReactNode } from "react";

/** Bloque al final de la ficha pública para compartir por WhatsApp. */
export function CompartirFichaPie({ boton }: { boton: ReactNode }) {
  return (
    <section className="grid gap-2 border-t border-line pt-5" aria-label="Compartir ficha">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink">Compartir en WhatsApp</p>
        {boton}
      </div>
      <p className="text-xs leading-snug text-muted">
        Enviá la imagen y el enlace de esta ficha. No reemplaza pedir turno por WhatsApp con el consultorio.
      </p>
    </section>
  );
}