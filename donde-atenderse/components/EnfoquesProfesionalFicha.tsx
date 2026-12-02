import type { VistaEnfoqueProfesional } from "@/lib/view";

export function EnfoquesProfesionalFicha({ enfoques }: { enfoques: VistaEnfoqueProfesional[] }) {
  if (enfoques.length === 0) return null;
  return (
    <div className="grid gap-1.5 text-sm text-muted">
      <p className="text-xs font-semibold uppercase tracking-wide text-menta/90">Enfoque</p>
      <ul className="grid gap-1">
        {enfoques.map((grupo) => (
          <li key={grupo.madre}>
            <span className="font-semibold text-ink/90">{grupo.madre}:</span> {grupo.subs.join(" · ")}
          </li>
        ))}
      </ul>
    </div>
  );
}