import type { ReactNode } from "react";

/**
 * Cabecera de ficha (lugar o profesional): foto/logo, rubro, título y acciones.
 * En pantallas chicas todo va en columna; la insignia nunca comparte fila con el título.
 */
export function EncabezadoFichaPublica({
  media,
  etiqueta,
  titulo,
  acciones,
}: {
  media?: ReactNode;
  etiqueta: ReactNode;
  titulo: string;
  acciones?: ReactNode;
}) {
  return (
    <header className="max-w-full min-w-0 overflow-hidden">
      <div className="flex max-w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        {media ? <div className="shrink-0 self-start">{media}</div> : null}
        <div className="max-w-full min-w-0 flex-1">
          <div className="max-w-full min-w-0">{etiqueta}</div>
          <h1 className="mt-1.5 max-w-full break-words text-[1.35rem] font-bold leading-tight tracking-tight sm:text-3xl lg:mt-2 lg:text-4xl">
            {titulo}
          </h1>
          {acciones ? (
            <div className="mt-2 flex max-w-full flex-wrap items-center gap-2">{acciones}</div>
          ) : null}
        </div>
      </div>
    </header>
  );
}