import type { VistaEnfoqueProfesional } from "@/lib/view";

export function EnfoquesProfesionalFicha({
  enfoques,
  estudios,
}: {
  enfoques: VistaEnfoqueProfesional[];
  estudios?: string;
}) {
  if (enfoques.length === 0 && !estudios?.trim()) return null;
  return (
    <div className="grid gap-2 text-sm text-muted">
      {enfoques.length > 0 ? (
        <div className="grid gap-1.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-menta/90">Enfoque</p>
          <ul className="grid gap-1">
            {enfoques.map((grupo) => (
              <li key={grupo.madre}>
                <span className="font-semibold text-ink/90">{grupo.madre}:</span> {grupo.subs.join(" · ")}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {estudios?.trim() ? (
        <p>
          <span className="font-semibold text-ink/90">Estudios:</span> {estudios}
        </p>
      ) : null}
    </div>
  );
}