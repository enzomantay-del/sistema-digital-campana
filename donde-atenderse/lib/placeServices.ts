/** Servicios y especialidades del lugar (sanatorio, hospital, centro de salud). */

export const SERVICIOS_LUGAR_GRUPOS = [
  { id: "urgencias_internacion", titulo: "Urgencias e internación" },
  { id: "cirugia", titulo: "Cirugía" },
  { id: "especialidades", titulo: "Especialidades médicas y ambulatorio" },
  { id: "diagnostico", titulo: "Diagnóstico y estudios" },
  { id: "terapeuticos", titulo: "Tratamientos y apoyo" },
  { id: "institucional", titulo: "Servicios del centro" },
] as const;

export type ServicioLugarGrupoId = (typeof SERVICIOS_LUGAR_GRUPOS)[number]["id"];

type ServicioDef = {
  id: string;
  label: string;
  grupo: ServicioLugarGrupoId;
};

export const SERVICIOS_LUGAR: readonly ServicioDef[] = [
  { id: "emergencias", label: "Guardia / emergencias", grupo: "urgencias_internacion" },
  { id: "internacion", label: "Internación", grupo: "urgencias_internacion" },
  { id: "uti", label: "Terapia intensiva (UTI)", grupo: "urgencias_internacion" },
  { id: "maternidad", label: "Maternidad", grupo: "urgencias_internacion" },
  { id: "neonatologia", label: "Neonatología", grupo: "urgencias_internacion" },
  { id: "pediatria_hospital", label: "Internación pediátrica", grupo: "urgencias_internacion" },

  { id: "cirugia", label: "Cirugía general", grupo: "cirugia" },
  { id: "cirugia_cardiovascular", label: "Cirugía cardiovascular", grupo: "cirugia" },

  { id: "clinica_medica", label: "Clínica médica", grupo: "especialidades" },
  { id: "pediatria", label: "Pediatría", grupo: "especialidades" },
  { id: "ginecologia", label: "Ginecología", grupo: "especialidades" },
  { id: "obstetricia", label: "Obstetricia", grupo: "especialidades" },
  { id: "tocoginecologia", label: "Tocoginecología", grupo: "especialidades" },
  { id: "cardiologia", label: "Cardiología", grupo: "especialidades" },
  { id: "cardiologia_intervencionista", label: "Cardiología intervencionista", grupo: "especialidades" },
  { id: "dermatologia", label: "Dermatología", grupo: "especialidades" },
  { id: "endocrinologia", label: "Endocrinología", grupo: "especialidades" },
  { id: "gastroenterologia", label: "Gastroenterología", grupo: "especialidades" },
  { id: "hematologia", label: "Hematología clínica", grupo: "especialidades" },
  { id: "infectologia", label: "Infectología", grupo: "especialidades" },
  { id: "nefrologia", label: "Nefrología", grupo: "especialidades" },
  { id: "neurologia", label: "Neurología", grupo: "especialidades" },
  { id: "oftalmologia", label: "Oftalmología", grupo: "especialidades" },
  { id: "oncologia", label: "Oncología", grupo: "especialidades" },
  { id: "orl", label: "Otorrinolaringología (ORL)", grupo: "especialidades" },
  { id: "psiquiatria", label: "Psiquiatría", grupo: "especialidades" },
  { id: "reumatologia", label: "Reumatología", grupo: "especialidades" },
  { id: "traumatologia_ortopedia", label: "Traumatología y ortopedia", grupo: "especialidades" },
  { id: "urologia", label: "Urología", grupo: "especialidades" },
  { id: "alergologia_inmunologia", label: "Alergología e inmunología", grupo: "especialidades" },
  { id: "medicina_deporte", label: "Medicina del deporte", grupo: "especialidades" },
  { id: "ambulatorio", label: "Atención ambulatoria (consultorios)", grupo: "especialidades" },

  { id: "electrocardiograma", label: "Electrocardiograma", grupo: "diagnostico" },
  { id: "ecografia", label: "Ecografía", grupo: "diagnostico" },
  { id: "ecografia_doppler", label: "Ecografía Doppler", grupo: "diagnostico" },
  { id: "radiografia", label: "Radiografía", grupo: "diagnostico" },
  { id: "tomografia_computada", label: "Tomografía computada (TC)", grupo: "diagnostico" },
  { id: "resonancia_magnetica", label: "Resonancia magnética (RMN)", grupo: "diagnostico" },
  { id: "mamografia", label: "Mamografía", grupo: "diagnostico" },
  { id: "densitometria_osea", label: "Densitometría ósea", grupo: "diagnostico" },
  { id: "medicina_nuclear", label: "Medicina nuclear", grupo: "diagnostico" },
  { id: "anatomia_patologica", label: "Anatomía patológica", grupo: "diagnostico" },
  { id: "videoendoscopia", label: "Videoendoscopia (estudio e intervención)", grupo: "diagnostico" },
  { id: "imagenologia_digital", label: "Imagenología digital", grupo: "diagnostico" },
  { id: "imagenes_propio", label: "Diagnóstico por imágenes en el lugar", grupo: "diagnostico" },
  { id: "laboratorio_propio", label: "Laboratorio en el lugar", grupo: "diagnostico" },

  { id: "hemodialisis", label: "Hemodiálisis", grupo: "terapeuticos" },
  { id: "hemoterapia", label: "Hemoterapia", grupo: "terapeuticos" },
  { id: "radioterapia", label: "Radioterapia", grupo: "terapeuticos" },
  { id: "rehabilitacion", label: "Rehabilitación / kinesiología hospitalaria", grupo: "terapeuticos" },
  { id: "fonoaudiologia", label: "Fonoaudiología", grupo: "terapeuticos" },
  { id: "nutricion", label: "Nutrición", grupo: "terapeuticos" },

  { id: "farmacia_interna", label: "Farmacia interna", grupo: "institucional" },
];

export type ServicioLugarId = (typeof SERVICIOS_LUGAR)[number]["id"];

const IDS_VALIDOS = new Set<string>(SERVICIOS_LUGAR.map((item) => item.id));

export function serviciosPorGrupo(): { titulo: string; servicios: readonly ServicioDef[] }[] {
  return SERVICIOS_LUGAR_GRUPOS.map((grupo) => ({
    titulo: grupo.titulo,
    servicios: SERVICIOS_LUGAR.filter((item) => item.grupo === grupo.id),
  })).filter((bloque) => bloque.servicios.length > 0);
}

export function serviciosIdsDesdeCampo(value: string | null | undefined): ServicioLugarId[] {
  if (!value?.trim()) return [];
  return value
    .split(",")
    .map((parte) => parte.trim())
    .filter((id): id is ServicioLugarId => IDS_VALIDOS.has(id));
}

export function serviciosCampoDesdeIds(ids: string[]): string {
  const unicos = [...new Set(ids.map((id) => id.trim()).filter((id) => IDS_VALIDOS.has(id)))];
  return unicos.join(",");
}

export function etiquetasServiciosLugar(ids: string[]): string[] {
  const etiquetas: string[] = [];
  for (const id of ids) {
    const label = SERVICIOS_LUGAR.find((item) => item.id === id)?.label;
    if (label) etiquetas.push(label);
  }
  return etiquetas;
}

export function etiquetaServicioLugar(id: string): string {
  return SERVICIOS_LUGAR.find((item) => item.id === id)?.label ?? id;
}

/** En laboratorio/imágenes no mostramos el checkbox redundante «en el lugar». */
export function serviciosLugarParaEditor(kind: string) {
  return SERVICIOS_LUGAR.filter((servicio) => {
    if (kind === "laboratorio" && servicio.id === "laboratorio_propio") return false;
    if (kind === "imagenes" && servicio.id === "imagenes_propio") return false;
    return true;
  });
}

export function serviciosIdsParaVista(kind: string, ids: string[]): string[] {
  if (kind === "laboratorio") return ids.filter((id) => id !== "laboratorio_propio");
  if (kind === "imagenes") return ids.filter((id) => id !== "imagenes_propio");
  return ids;
}

export function serviciosPorGrupoParaEditor(kind: string): { titulo: string; servicios: readonly ServicioDef[] }[] {
  const permitidos = new Set(serviciosLugarParaEditor(kind).map((item) => item.id));
  return serviciosPorGrupo()
    .map((bloque) => ({
      titulo: bloque.titulo,
      servicios: bloque.servicios.filter((item) => permitidos.has(item.id)),
    }))
    .filter((bloque) => bloque.servicios.length > 0);
}