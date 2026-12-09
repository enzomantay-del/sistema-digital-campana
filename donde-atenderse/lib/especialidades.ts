import { bloquesCatalogoClinicoInstitucional, etiquetasCatalogoClinico } from "@/lib/placeServices";

/** Derivado de SERVICIOS_LUGAR: misma fuente que admin (servicios) y secretaría. */
export const ESPECIALIDADES_CATALOGO = etiquetasCatalogoClinico();

export type BloqueEspecialidadesLugarEditor = {
  titulo: string;
  items: string[];
};

/** Agrupa como en admin: consultorios del edificio + apoyo y estudios clínicos. */
export function bloquesEspecialidadesLugarEditor(): BloqueEspecialidadesLugarEditor[] {
  return bloquesCatalogoClinicoInstitucional();
}

/** Unifica sinónimos al agrupar profesionales con el listado institucional. */
const CANONICA_ESPECIALIDAD = new Map<string, string>([
  ["Alergia e inmunología", "Alergología e inmunología"],
  ["Hematología", "Hematología clínica"],
]);

export function canonicaEspecialidad(etiqueta: string): string {
  const limpia = etiqueta.trim();
  return CANONICA_ESPECIALIDAD.get(limpia) ?? limpia;
}

export function especialidadesDesdeCampo(value: string | null | undefined): string[] {
  if (!value?.trim()) return [];
  return value
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function campoDesdeEspecialidades(items: string[]): string {
  const unicos = [...new Set(items.map((item) => item.trim()).filter(Boolean))];
  return unicos.join("|");
}

export function etiquetaEspecialidades(items: string[], specialtyLegacy = ""): string {
  if (items.length > 0) return items.join(" · ");
  return specialtyLegacy.trim() || "Especialidad sin cargar";
}