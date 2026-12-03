import type { ReactNode } from "react";

/** Título de ficha + acciones (compartir, insignia). En móvil van en columna para evitar overflow. */
export function CabeceraTituloFicha({
  titulo,
  acciones,
}: {
  titulo: string;
  acciones?: ReactNode;
}) {
  return (
    <div className="grid min-w-0 gap-2 sm:flex sm:items-start sm:gap-2">
      <h1 className="min-w-0 break-words text-[1.35rem] font-bold leading-tight tracking-tight sm:flex-1 sm:text-3xl lg:text-4xl">
        {titulo}
      </h1>
      {acciones ? (
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto sm:shrink-0 sm:justify-end sm:pt-0.5">
          {acciones}
        </div>
      ) : null}
    </div>
  );
}