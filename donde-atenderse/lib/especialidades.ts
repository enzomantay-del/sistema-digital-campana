import { SERVICIOS_LUGAR } from "@/lib/placeServices";

/** Especialidades seleccionables en la ficha (múltiples). */
export const ESPECIALIDADES_CATALOGO = [
  "Clínica médica",
  "Pediatría",
  "Traumatología",
  "Ginecología",
  "Obstetricia",
  "Cardiología",
  "Endocrinología",
  "Oftalmología",
  "Psiquiatría",
  "Psicología",
  "Psicopedagogía",
  "Odontología",
  "Kinesiología",
  "Fonoaudiología",
  "Nutrición",
  "Dermatología",
  "Flebología",
  "Hematología",
  "Alergia e inmunología",
  "Cosmetología",
  "Estética",
  "Podocosmetría",
  "Urología",
  "Neurología",
  "Cirugía general",
  "Anestesiología",
  "Medicina laboral",
  "Diagnóstico por imágenes",
  "Laboratorio",
] as const;

const IDS_SERVICIO_NO_ESPECIALIDAD_LUGAR = new Set(["ambulatorio"]);

/** Mismas opciones de «Consultorios y especialidades» que el editor de lugar (admin). */
export function consultoriosEspecialidadesDesdeServicios(): string[] {
  return SERVICIOS_LUGAR.filter(
    (item) => item.grupo === "especialidades" && !IDS_SERVICIO_NO_ESPECIALIDAD_LUGAR.has(item.id),
  )
    .map((item) => item.label)
    .sort((a, b) => a.localeCompare(b, "es"));
}

/** Catálogo completo para Cargas → Especialidades del lugar (consultorios admin + fichas de profesionales). */
export function catalogoEspecialidadesLugarEditor(): string[] {
  const unicos = new Set<string>([...ESPECIALIDADES_CATALOGO, ...consultoriosEspecialidadesDesdeServicios()]);
  return [...unicos].sort((a, b) => a.localeCompare(b, "es"));
}

export type BloqueEspecialidadesLugarEditor = {
  titulo: string;
  items: string[];
};

/** Agrupa como en admin: consultorios del edificio + resto (odontología, estudios, etc.). */
export function bloquesEspecialidadesLugarEditor(): BloqueEspecialidadesLugarEditor[] {
  const consultorios = consultoriosEspecialidadesDesdeServicios();
  const setConsultorios = new Set(consultorios);
  const otras = catalogoEspecialidadesLugarEditor()
    .filter((item) => !setConsultorios.has(item))
    .sort((a, b) => a.localeCompare(b, "es"));
  return [
    { titulo: "Consultorios y especialidades", items: consultorios },
    { titulo: "Otras disciplinas y estudios en el lugar", items: otras },
  ].filter((bloque) => bloque.items.length > 0);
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