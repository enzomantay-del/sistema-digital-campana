import type { BloqueServiciosVista } from "@/lib/placeServices";

function Pastillas({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="pastilla pastilla-compacta pastilla-activa text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}

function cantidadItems(bloque: BloqueServiciosVista): number {
  if (bloque.subtitulos?.length) {
    return bloque.subtitulos.reduce((total, sub) => total + sub.items.length, 0);
  }
  return bloque.items.length;
}

/** Servicios del lugar agrupados por categoría (ficha pública). Cada bloque se expande al tocar. */
export function ListaServiciosLugar({ bloques }: { bloques: BloqueServiciosVista[] }) {
  if (!bloques.length) return null;
  return (
    <div className="grid gap-2">
      {bloques.map((bloque) => {
        const cantidad = cantidadItems(bloque);
        return (
          <details
            key={bloque.titulo}
            className="group rounded-2xl border border-line bg-paper/60 px-3 py-1 sm:px-4 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-2.5 text-left">
              <span className="text-sm font-semibold uppercase tracking-wide text-menta">{bloque.titulo}</span>
              <span className="shrink-0 text-sm text-muted">
                {cantidad === 1 ? "1 ítem" : `${cantidad} ítems`} ·{" "}
                <span className="font-medium text-link group-open:hidden">Ver</span>
                <span className="hidden font-medium text-link group-open:inline">Ocultar</span>
              </span>
            </summary>
            <div className="grid gap-3 border-t border-line pb-3 pt-2">
              {bloque.subtitulos?.length ? (
                bloque.subtitulos.map((sub) => (
                  <div key={sub.titulo} className="grid gap-1.5">
                    <p className="text-sm font-medium text-ink">{sub.titulo}</p>
                    <Pastillas items={sub.items} />
                  </div>
                ))
              ) : (
                <Pastillas items={bloque.items} />
              )}
            </div>
          </details>
        );
      })}
    </div>
  );
}