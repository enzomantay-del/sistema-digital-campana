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

/** Servicios del lugar agrupados por categoría (ficha pública). */
export function ListaServiciosLugar({ bloques }: { bloques: BloqueServiciosVista[] }) {
  if (!bloques.length) return null;
  return (
    <div className="grid gap-4">
      {bloques.map((bloque) => (
        <section key={bloque.titulo} className="grid gap-2 rounded-2xl border border-line bg-paper/60 px-3 py-3 sm:px-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-menta">{bloque.titulo}</h3>
          {bloque.subtitulos?.length ? (
            <div className="grid gap-3">
              {bloque.subtitulos.map((sub) => (
                <div key={sub.titulo} className="grid gap-1.5">
                  <p className="text-sm font-medium text-ink">{sub.titulo}</p>
                  <Pastillas items={sub.items} />
                </div>
              ))}
            </div>
          ) : (
            <Pastillas items={bloque.items} />
          )}
        </section>
      ))}
    </div>
  );
}