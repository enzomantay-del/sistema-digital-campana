"use client";

import type { LugarOpcionPresencia } from "@/lib/placePresence";

function etiquetaOpcion(lugar: LugarOpcionPresencia) {
  return `${lugar.name} · ${lugar.locality}`;
}

export function SelectorPresenciaLugares({
  opciones,
  seleccionados,
  titulo,
  descripcion,
  onChange,
}: {
  opciones: LugarOpcionPresencia[];
  seleccionados: string[];
  titulo: string;
  descripcion: string;
  onChange: (ids: string[]) => void;
}) {
  if (opciones.length === 0) {
    return (
      <section className="grid gap-2 rounded-xl border border-line bg-paper px-4 py-3">
        <h3 className="text-lg font-semibold">{titulo}</h3>
        <p className="text-sm text-muted">
          Todavía no hay otros lugares publicados para vincular. Publicá las fichas correspondientes y volvé a cargar esta
          página.
        </p>
      </section>
    );
  }

  function alternar(id: string, activo: boolean) {
    if (activo) {
      onChange(seleccionados.filter((item) => item !== id));
    } else {
      onChange([...seleccionados, id]);
    }
  }

  let localidadActual = "";
  const bloques: { localidad: string; items: LugarOpcionPresencia[] }[] = [];
  for (const opcion of opciones) {
    if (opcion.locality !== localidadActual) {
      localidadActual = opcion.locality;
      bloques.push({ localidad: localidadActual, items: [] });
    }
    bloques[bloques.length - 1].items.push(opcion);
  }

  return (
    <section className="grid gap-3">
      <div className="grid gap-1">
        <h3 className="text-lg font-semibold">{titulo}</h3>
        <p className="text-sm text-muted">{descripcion}</p>
      </div>
      <div className="grid gap-4">
        {bloques.map((bloque) => (
          <div key={bloque.localidad} className="grid gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{bloque.localidad}</p>
            <div className="grid grid-cols-1 gap-2">
              {bloque.items.map((lugar) => {
                const activo = seleccionados.includes(lugar.id);
                return (
                  <label
                    key={lugar.id}
                    className={activo ? "pastilla pastilla-compacta pastilla-activa" : "pastilla pastilla-compacta"}
                  >
                    <input
                      className="sr-only"
                      type="checkbox"
                      checked={activo}
                      onChange={() => alternar(lugar.id, activo)}
                    />
                    {etiquetaOpcion(lugar)}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}