import {
  filtrarSubespecialidadesValidas,
  subespecialidadesActivasParaMadre,
  type ParSubespecialidad,
} from "@/lib/subespecialidades";

type Props = {
  madres: string[];
  pares: ParSubespecialidad[];
  onChange: (pares: ParSubespecialidad[]) => void;
};

export function EditorSubespecialidades({ madres, pares, onChange }: Props) {
  const madresConEnfoque = madres.filter((m) => subespecialidadesActivasParaMadre(m).length > 0);
  if (madresConEnfoque.length === 0) return null;

  function estaActiva(madre: string, sub: string) {
    return pares.some((p) => p.madre === madre && p.sub === sub);
  }

  function toggle(madre: string, sub: string, activa: boolean) {
    const siguientes = activa
      ? [...pares, { madre, sub }]
      : pares.filter((p) => !(p.madre === madre && p.sub === sub));
    onChange(filtrarSubespecialidadesValidas(madres, siguientes));
  }

  return (
    <fieldset className="grid gap-4 rounded-2xl border border-line bg-[#f8fafc] p-4">
      <legend className="font-semibold">Enfoque (opcional)</legend>
      <p className="text-sm text-muted">
        Precisá dentro de cada especialidad qué hacés (por ejemplo ecografía o tocoginecología). En fonoaudiología podés
        marcar estudios de consultorio (audiometría, logoaudiometría, impedanciometría). Solo aparece si la especialidad
        está marcada arriba.
      </p>
      {madresConEnfoque.map((madre) => {
        const opciones = subespecialidadesActivasParaMadre(madre);
        return (
          <div key={madre} className="grid gap-2">
            <p className="text-sm font-semibold text-ink">{madre}</p>
            <div className="flex flex-wrap gap-2">
              {opciones.map((sub) => {
                const activa = estaActiva(madre, sub);
                return (
                  <label key={`${madre}-${sub}`} className={activa ? "pastilla pastilla-activa" : "pastilla text-sm"}>
                    <input
                      className="sr-only"
                      type="checkbox"
                      checked={activa}
                      onChange={(event) => toggle(madre, sub, event.target.checked)}
                    />
                    {sub}
                  </label>
                );
              })}
            </div>
          </div>
        );
      })}
    </fieldset>
  );
}