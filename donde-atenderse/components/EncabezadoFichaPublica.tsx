import type { ReactNode } from "react";

/**
 * Cabecera de ficha (lugar o profesional): foto/logo, rubro, título y acciones.
 * En pantallas chicas todo va en columna; la insignia nunca comparte fila con el título.
 */
export function EncabezadoFichaPublica({
  media,
  etiqueta,
  titulo,
  insignia,
}: {
  media?: ReactNode;
  etiqueta: ReactNode;
  titulo: string;
  /** Insignia de verificación (mismo tamaño visual que el botón compartir en el pie). */
  insignia?: ReactNode;
}) {
  return (
    <header className="max-w-full min-w-0 overflow-hidden">
      <div className="flex max-w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
        {media ? <div className="shrink-0 self-start">{media}</div> : null}
        <div className="max-w-full min-w-0 flex-1">
          <div className="max-w-full min-w-0">{etiqueta}</div>
          <div className="mt-1.5 flex min-w-0 items-start gap-2 sm:mt-2 lg:mt-2">
            <h1 className="min-w-0 flex-1 break-words text-[1.35rem] font-bold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              {titulo}
            </h1>
            {insignia ? <div className="flex shrink-0 items-center pt-0.5">{insignia}</div> : null}
          </div>
        </div>
      </div>
    </header>
  );
}