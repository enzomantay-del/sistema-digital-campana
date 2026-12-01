"use client";

import type { ReactNode } from "react";

/** Bloque del panel de administración con título y borde uniforme. */
export function PanelAdminSeccion({
  id,
  titulo,
  descripcion,
  accion,
  children,
  contador,
  colapsable,
  iniciarAbierto = true,
}: {
  id?: string;
  titulo: string;
  descripcion?: string;
  accion?: ReactNode;
  children: ReactNode;
  /** Ej. cantidad de filas; se muestra junto al título. */
  contador?: number;
  /** Reduce scroll: la sección se puede plegar. */
  colapsable?: boolean;
  iniciarAbierto?: boolean;
}) {
  const tituloCompleto = contador != null ? `${titulo} (${contador})` : titulo;

  const cabecera = (
    <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-3">
      <div className="grid min-w-0 flex-1 gap-0.5">
        <h2 className="text-lg font-semibold tracking-tight">{tituloCompleto}</h2>
        {descripcion ? <p className="text-sm text-muted">{descripcion}</p> : null}
      </div>
      {accion ? (
        <div
          className="shrink-0"
          onClick={(event) => event.stopPropagation()}
          onKeyDown={(event) => event.stopPropagation()}
        >
          {accion}
        </div>
      ) : null}
    </header>
  );

  if (!colapsable) {
    return (
      <section id={id} className="panel-admin-bloque grid gap-3 scroll-mt-24">
        {cabecera}
        {children}
      </section>
    );
  }

  return (
    <details
      id={id}
      className="panel-admin-bloque scroll-mt-24 [&_summary::-webkit-details-marker]:hidden"
      open={iniciarAbierto}
    >
      <summary className="cursor-pointer list-none select-none">{cabecera}</summary>
      <div className="grid gap-3 pt-3">{children}</div>
    </details>
  );
}