import {
  ESTUDIOS_FONOAUDIOLOGICOS,
  esEstudioFonoaudiologico,
  ordenarEstudiosFonoaudiologicos,
} from "@/lib/estudiosFonoaudiologicos";

/**
 * Subespecialidades / enfoque por especialidad madre (vocabulario controlado).
 * Solo se muestran en el editor cuando la madre está tildada.
 */
export const SUBESPECIALIDADES_POR_ESPECIALIDAD: Partial<Record<string, readonly string[]>> = {
  "Clínica médica": [
    "Medicina general",
    "Diabetología",
    "Hipertensión arterial",
    "Neumonología",
    "Gastroenterología",
    "Geriatría",
    "Infectología",
    "Reumatología",
  ],
  Pediatría: [
    "Neonatología",
    "Adolescencia",
    "Infectología pediátrica",
    "Neumonología pediátrica",
    "Cardiología pediátrica",
    "Gastroenterología pediátrica",
    "Neurología pediátrica",
  ],
  Traumatología: [
    "Columna",
    "Rodilla",
    "Hombro",
    "Mano y muñeca",
    "Pie y tobillo",
    "Cadera",
    "Cirugía artroscópica",
    "Medicina deportiva",
    "Ortopedia pediátrica",
  ],
  Ginecología: [
    "Tocoginecología",
    "Mastología",
    "Ginecología oncológica",
    "Colposcopía",
    "Fertilidad y reproducción asistida",
    "Menopausia",
    "Ginecología infanto-juvenil",
    "Uroginecología",
  ],
  Obstetricia: [
    "Alto riesgo obstétrico",
    "Ecografía obstétrica",
    "Control prenatal",
    "Medicina fetal",
  ],
  Cardiología: [
    "Arritmias",
    "Ecocardiografía",
    "Hemodinamia",
    "Cardiología pediátrica",
    "Insuficiencia cardíaca",
    "Hipertensión arterial",
    "Prevención cardiovascular",
  ],
  Endocrinología: [
    "Diabetes",
    "Tiroides",
    "Obesidad y metabolismo",
    "Osteoporosis",
    "Endocrinología pediátrica",
  ],
  Oftalmología: [
    "Córnea",
    "Glaucoma",
    "Retina",
    "Estrabismo",
    "Oftalmopediatría",
    "Cirugía refractiva",
  ],
  Psiquiatría: [
    "Psiquiatría infanto-juvenil",
    "Adicciones",
    "Trastornos del ánimo",
    "Psicogeriatría",
    "Salud mental comunitaria",
  ],
  Psicología: [
    "Psicología infantil",
    "Psicología de la adolescencia",
    "Terapia cognitivo-conductual",
    "Neuropsicología",
    "Pareja y familia",
    "Psicología clínica",
  ],
  Psicopedagogía: ["Dificultades de aprendizaje", "Orientación escolar", "Trastornos del lenguaje"],
  Cosmetología: ["Facial", "Corporal", "Depilación"],
  Estética: ["Tratamientos faciales", "Tratamientos corporales", "Medicina estética"],
  Podocosmetría: ["Cuidado de pies", "Uñas", "Talones y durezas"],
  Odontología: [
    "Ortodoncia",
    "Odontopediatría",
    "Implantología",
    "Endodoncia",
    "Periodoncia",
    "Cirugía maxilofacial",
    "Estética dental",
    "Prótesis",
  ],
  Kinesiología: [
    "Kinesiología traumatológica",
    "Kinesiología respiratoria",
    "Kinesiología neurológica",
    "Kinesiología deportiva",
    "Rehabilitación vestibular",
    "Drenaje linfático",
  ],
  Fonoaudiología: [
    "Lenguaje infantil",
    "Trastornos de la voz",
    "Audición",
    "Deglución",
    "Fonoaudiología escolar",
    ...ESTUDIOS_FONOAUDIOLOGICOS,
  ],
  Nutrición: ["Nutrición clínica", "Nutrición deportiva", "Nutrición infantil", "Diabetes y metabolismo", "Obesidad"],
  Dermatología: [
    "Dermatología pediátrica",
    "Dermatología oncológica",
    "Tricología",
    "Acné y rosácea",
    "Dermatitis y alergias cutáneas",
  ],
  Flebología: ["Várices y arañas vasculares", "Úlceras venosas", "Trombosis venosa"],
  Hematología: [
    "Anemias",
    "Trastornos de la coagulación",
    "Hemofilia",
    "Leucemias y linfomas",
    "Trasplante de médula ósea",
  ],
  Urología: ["Andrología", "Litiasis urinaria", "Urología oncológica", "Urología pediátrica"],
  Neurología: ["Epilepsia", "Cefaleas", "Enfermedades neurodegenerativas", "Neurología vascular", "Neuropediatría"],
  "Cirugía general": [
    "Cirugía abdominal",
    "Cirugía oncológica",
    "Cirugía de urgencias",
    "Cirugía hepatobiliar",
  ],
  Anestesiología: [
    "Anestesia obstétrica",
    "Anestesia pediátrica",
    "Anestesia cardiovascular",
    "Medicina del dolor",
  ],
  "Medicina laboral": ["Medicina legal laboral", "Salud ocupacional", "Prevención de riesgos"],
  "Diagnóstico por imágenes": [
    "Radiografía",
    "Ecografía",
    "Tomografía computada",
    "Resonancia magnética",
    "Mamografía",
    "Doppler",
    "Densitometría ósea",
    "Medicina nuclear",
  ],
  Laboratorio: [
    "Bioquímica clínica",
    "Hematología",
    "Microbiología",
    "Inmunología",
    "Anatomía patológica",
  ],
};

export type ParSubespecialidad = { madre: string; sub: string };

const UNION = ">";

export function subespecialidadesDesdeCampo(value: string | null | undefined): ParSubespecialidad[] {
  if (!value?.trim()) return [];
  const pares: ParSubespecialidad[] = [];
  for (const trozo of value.split("|")) {
    const item = trozo.trim();
    if (!item) continue;
    const idx = item.indexOf(UNION);
    if (idx <= 0) continue;
    const madre = item.slice(0, idx).trim();
    const sub = item.slice(idx + 1).trim();
    if (madre && sub) pares.push({ madre, sub });
  }
  return pares;
}

export function campoDesdeSubespecialidades(pares: ParSubespecialidad[]): string {
  const vistos = new Set<string>();
  const lista: string[] = [];
  for (const { madre, sub } of pares) {
    const m = madre.trim();
    const s = sub.trim();
    if (!m || !s) continue;
    const clave = `${m}${UNION}${s}`;
    if (vistos.has(clave)) continue;
    vistos.add(clave);
    lista.push(clave);
  }
  return lista.join("|");
}

function catalogoIncluye(madre: string, sub: string) {
  const opciones = SUBESPECIALIDADES_POR_ESPECIALIDAD[madre as keyof typeof SUBESPECIALIDADES_POR_ESPECIALIDAD];
  return (opciones ?? []).some((item) => item === sub);
}

/** Deja solo pares válidos (madre tildada + sub del catálogo). */
export function filtrarSubespecialidadesValidas(madres: string[], pares: ParSubespecialidad[]): ParSubespecialidad[] {
  const setMadres = new Set(madres.map((m) => m.trim()).filter(Boolean));
  return pares.filter((p) => setMadres.has(p.madre) && catalogoIncluye(p.madre, p.sub));
}

export function agruparSubespecialidades(pares: ParSubespecialidad[]) {
  const mapa = new Map<string, string[]>();
  for (const { madre, sub } of pares) {
    const lista = mapa.get(madre) ?? [];
    if (!lista.includes(sub)) lista.push(sub);
    mapa.set(madre, lista);
  }
  return [...mapa.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "es"))
    .map(([madre, subs]) => ({ madre, subs: subs.sort((x, y) => x.localeCompare(y, "es")) }));
}

export function estudiosFonoaudiologicosDesdeEnfoque(pares: ParSubespecialidad[]): string[] {
  return ordenarEstudiosFonoaudiologicos(pares.map((p) => p.sub));
}

export function enfoqueSinEstudiosFonoaudiologicos(pares: ParSubespecialidad[]): ParSubespecialidad[] {
  return pares.filter((p) => !esEstudioFonoaudiologico(p.sub));
}

export function subespecialidadesClinicasParaMadre(madre: string) {
  return subespecialidadesActivasParaMadre(madre).filter((sub) => !esEstudioFonoaudiologico(sub));
}

export function subespecialidadesEstudiosParaMadre(madre: string) {
  if (madre !== "Fonoaudiología") return [];
  return [...ESTUDIOS_FONOAUDIOLOGICOS];
}

export function resumenEnfoquesTexto(pares: ParSubespecialidad[], maximo = 3) {
  const subs = enfoqueSinEstudiosFonoaudiologicos(pares).map((p) => p.sub);
  if (subs.length === 0) return "";
  const visibles = subs.slice(0, maximo);
  const extra = subs.length - visibles.length;
  return extra > 0 ? `${visibles.join(" · ")} +${extra}` : visibles.join(" · ");
}

export function subespecialidadesActivasParaMadre(madre: string) {
  return SUBESPECIALIDADES_POR_ESPECIALIDAD[madre as keyof typeof SUBESPECIALIDADES_POR_ESPECIALIDAD] ?? [];
}

export function madresConCatalogoSubespecialidad() {
  return Object.keys(SUBESPECIALIDADES_POR_ESPECIALIDAD);
}