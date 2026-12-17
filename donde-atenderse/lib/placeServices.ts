/** Servicios y especialidades del lugar (sanatorio, hospital, centro de salud). */

import {
  ESTUDIOS_FONOAUDIOLOGICOS,
  IDS_SERVICIO_ESTUDIO_FONOAUDIO,
  IDS_ESTUDIOS_FONOAUDIOLOGICOS,
} from "@/lib/estudiosFonoaudiologicos";

export const SERVICIOS_LUGAR_GRUPOS = [
  { id: "urgencias_internacion", titulo: "Urgencias e internación" },
  { id: "cirugia", titulo: "Cirugía" },
  { id: "especialidades", titulo: "Consultorios y especialidades" },
  { id: "diagnostico", titulo: "Diagnóstico y estudios" },
  { id: "terapeuticos", titulo: "Tratamientos y apoyo" },
  { id: "institucional", titulo: "Servicios del centro" },
] as const;

export type ServicioLugarGrupoId = (typeof SERVICIOS_LUGAR_GRUPOS)[number]["id"];

/**
 * Catálogo único de servicios del lugar (admin → Place.services por id).
 * Las especialidades clínicas derivan etiquetas para secretaría (Place.specialties)
 * y fichas de profesional: agregar acá en el grupo que corresponda.
 */
export type ServicioDef = {
  id: string;
  label: string;
  grupo: ServicioLugarGrupoId;
  /** Etiquetas en fichas profesionales y listado institucional (sinónimos históricos). */
  etiquetasEspecialidad?: readonly string[];
  /** No aparece en secretaría ni en selector de especialidad del profesional. */
  excluirCatalogoClinico?: boolean;
};

const IDS_TERAPEUTICOS_CATALOGO_CLINICO = new Set(["fonoaudiologia", "nutricion", "kinesiologia"]);

export const SERVICIOS_LUGAR: readonly ServicioDef[] = [
  { id: "emergencias", label: "Guardia / emergencias", grupo: "urgencias_internacion" },
  { id: "internacion", label: "Internación", grupo: "urgencias_internacion" },
  { id: "uti", label: "Terapia intensiva (UTI)", grupo: "urgencias_internacion" },
  { id: "maternidad", label: "Maternidad", grupo: "urgencias_internacion" },
  { id: "partos", label: "Partos", grupo: "urgencias_internacion" },
  { id: "cesareas", label: "Cesáreas", grupo: "urgencias_internacion" },
  { id: "neonatologia", label: "Neonatología", grupo: "urgencias_internacion" },
  { id: "pediatria_hospital", label: "Internación pediátrica", grupo: "urgencias_internacion" },

  { id: "cirugia", label: "Cirugía general", grupo: "cirugia" },
  { id: "cirugia_cardiovascular", label: "Cirugía cardiovascular", grupo: "cirugia" },
  {
    id: "cirugia_ginecologica_obstetrica",
    label: "Cirugía ginecológica y obstétrica",
    grupo: "cirugia",
  },

  { id: "clinica_medica", label: "Clínica médica", grupo: "especialidades" },
  { id: "pediatria", label: "Pediatría", grupo: "especialidades" },
  { id: "ginecologia", label: "Ginecología", grupo: "especialidades" },
  { id: "obstetricia", label: "Obstetricia", grupo: "especialidades" },
  { id: "tocoginecologia", label: "Tocoginecología", grupo: "especialidades" },
  { id: "cardiologia", label: "Cardiología", grupo: "especialidades" },
  {
    id: "cardiologia_general_metabolica",
    label: "Cardiología general y metabólica",
    grupo: "especialidades",
  },
  { id: "cardiologia_intervencionista", label: "Cardiología intervencionista", grupo: "especialidades" },
  { id: "dermatologia", label: "Dermatología", grupo: "especialidades" },
  { id: "flebologia", label: "Flebología", grupo: "especialidades" },
  { id: "endocrinologia", label: "Endocrinología", grupo: "especialidades" },
  { id: "gastroenterologia", label: "Gastroenterología", grupo: "especialidades" },
  { id: "infectologia", label: "Infectología", grupo: "especialidades" },
  { id: "nefrologia", label: "Nefrología", grupo: "especialidades" },
  { id: "neurologia", label: "Neurología", grupo: "especialidades" },
  { id: "oftalmologia", label: "Oftalmología", grupo: "especialidades" },
  { id: "oncologia", label: "Oncología", grupo: "especialidades" },
  { id: "orl", label: "Otorrinolaringología (ORL)", grupo: "especialidades" },
  { id: "psicologia", label: "Psicología", grupo: "especialidades" },
  { id: "psicopedagogia", label: "Psicopedagogía", grupo: "especialidades" },
  { id: "psiquiatria", label: "Psiquiatría", grupo: "especialidades" },
  { id: "cosmetologia", label: "Cosmetología", grupo: "especialidades" },
  { id: "estetica", label: "Estética", grupo: "especialidades" },
  { id: "podocosmetria", label: "Podocosmetría", grupo: "especialidades" },
  { id: "reumatologia", label: "Reumatología", grupo: "especialidades" },
  { id: "traumatologia", label: "Traumatología", grupo: "especialidades" },
  { id: "traumatologia_ortopedia", label: "Traumatología y ortopedia", grupo: "especialidades" },
  { id: "odontologia", label: "Odontología", grupo: "especialidades" },
  { id: "kinesiologia", label: "Kinesiología", grupo: "especialidades" },
  { id: "anestesiologia", label: "Anestesiología", grupo: "especialidades" },
  { id: "medicina_laboral", label: "Medicina laboral", grupo: "especialidades" },
  { id: "urologia", label: "Urología", grupo: "especialidades" },
  {
    id: "alergologia_inmunologia",
    label: "Alergología e inmunología",
    grupo: "especialidades",
    etiquetasEspecialidad: ["Alergología e inmunología", "Alergia e inmunología"],
  },
  {
    id: "hematologia",
    label: "Hematología clínica",
    grupo: "especialidades",
    etiquetasEspecialidad: ["Hematología clínica", "Hematología"],
  },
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
  ...ESTUDIOS_FONOAUDIOLOGICOS.map((label) => ({
    id: IDS_SERVICIO_ESTUDIO_FONOAUDIO[label],
    label,
    grupo: "terapeuticos" as const,
    excluirCatalogoClinico: true,
  })),
  { id: "nutricion", label: "Nutrición", grupo: "terapeuticos" },

  { id: "farmacia_interna", label: "Farmacia interna", grupo: "institucional" },
  {
    id: "programa_salud_adolescente",
    label: "Programa provincial de salud integral del adolescente",
    grupo: "institucional",
    excluirCatalogoClinico: true,
  },
  { id: "adiccion", label: "Adicción", grupo: "institucional", excluirCatalogoClinico: true },
  {
    id: "trabajo_social",
    label: "Trabajo social",
    grupo: "institucional",
    etiquetasEspecialidad: ["Trabajo social"],
  },
  { id: "vacunatorio", label: "Vacunatorio", grupo: "institucional", excluirCatalogoClinico: true },
];

/** Etiquetas para fichas de profesional y listado institucional del lugar. */
export function etiquetasEspecialidadDeServicio(item: ServicioDef): string[] {
  if (item.excluirCatalogoClinico) return [];
  if (item.etiquetasEspecialidad?.length) return [...item.etiquetasEspecialidad];
  if (item.grupo === "especialidades" && item.id !== "ambulatorio") return [item.label];
  if (item.grupo === "terapeuticos" && IDS_TERAPEUTICOS_CATALOGO_CLINICO.has(item.id)) return [item.label];
  if (item.id === "imagenes_propio") return ["Diagnóstico por imágenes"];
  if (item.id === "laboratorio_propio") return ["Laboratorio"];
  return [];
}

/** Todas las especialidades seleccionables en profesional, secretaría (y búsqueda). */
export function etiquetasCatalogoClinico(): readonly string[] {
  const unicos = new Set<string>();
  for (const item of SERVICIOS_LUGAR) {
    for (const etiqueta of etiquetasEspecialidadDeServicio(item)) unicos.add(etiqueta);
  }
  return Object.freeze([...unicos].sort((a, b) => a.localeCompare(b, "es")));
}

export function serviciosConsultoriosInstitucionales(): readonly ServicioDef[] {
  return SERVICIOS_LUGAR.filter(
    (item) => item.grupo === "especialidades" && item.id !== "ambulatorio" && !item.excluirCatalogoClinico,
  );
}

export function serviciosOtrasEspecialidadesInstitucionales(): readonly ServicioDef[] {
  return SERVICIOS_LUGAR.filter(
    (item) =>
      !item.excluirCatalogoClinico &&
      item.grupo !== "especialidades" &&
      etiquetasEspecialidadDeServicio(item).length > 0,
  );
}

/** Bloques del panel Cargas → Especialidades del lugar (alineado al editor admin). */
export function bloquesCatalogoClinicoInstitucional(): { titulo: string; items: string[] }[] {
  const bloques: { titulo: string; items: string[] }[] = [];
  const consultorios = serviciosConsultoriosInstitucionales()
    .map((item) => item.label)
    .sort((a, b) => a.localeCompare(b, "es"));
  if (consultorios.length > 0) {
    bloques.push({ titulo: "Consultorios y especialidades", items: consultorios });
  }
  bloques.push({ titulo: "Estudios", items: [...ESTUDIOS_FONOAUDIOLOGICOS] });
  const setConsultorios = new Set(consultorios);
  const setEstudiosFono = new Set<string>(ESTUDIOS_FONOAUDIOLOGICOS);
  const otras = serviciosOtrasEspecialidadesInstitucionales()
    .flatMap((item) => etiquetasEspecialidadDeServicio(item))
    .filter((etiqueta) => !setConsultorios.has(etiqueta) && !setEstudiosFono.has(etiqueta))
    .sort((a, b) => a.localeCompare(b, "es"));
  const unicasOtras = [...new Set(otras)];
  if (unicasOtras.length > 0) {
    bloques.push({ titulo: "Otras disciplinas y estudios en el lugar", items: unicasOtras });
  }
  return bloques;
}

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

const IDS_IMAGENES_VISTA = new Set<ServicioLugarId>([
  "ecografia",
  "ecografia_doppler",
  "radiografia",
  "tomografia_computada",
  "resonancia_magnetica",
  "mamografia",
  "densitometria_osea",
  "medicina_nuclear",
  "imagenologia_digital",
  "imagenes_propio",
]);

/** Genéricos que no se muestran si ya hay ítems concretos del mismo bloque. */
const SERVICIOS_RESUMEN_VISTA: Partial<Record<ServicioLugarId, { grupo: ServicioLugarGrupoId; siHayOtro: boolean }>> = {
  ambulatorio: {
    grupo: "especialidades",
    siHayOtro: true,
  },
  imagenes_propio: {
    grupo: "diagnostico",
    siHayOtro: true,
  },
  imagenologia_digital: {
    grupo: "diagnostico",
    siHayOtro: true,
  },
};

export type BloqueServiciosVista = {
  titulo: string;
  /** Lista simple o vacía si hay subtitulos. */
  items: string[];
  subtitulos?: { titulo: string; items: string[] }[];
};

function tituloGrupoVista(grupoId: ServicioLugarGrupoId): string {
  switch (grupoId) {
    case "especialidades":
      return "Consultorios y especialidades";
    case "diagnostico":
      return "Estudios y diagnóstico";
    default:
      return SERVICIOS_LUGAR_GRUPOS.find((g) => g.id === grupoId)?.titulo ?? grupoId;
  }
}

function ordenarEtiquetas(items: string[]): string[] {
  return [...items].sort((a, b) => a.localeCompare(b, "es"));
}

/** Quita ítems «paraguas» cuando ya hay especialidades o estudios concretos marcados. */
export function filtrarServiciosRedundantesVista(ids: ServicioLugarId[]): ServicioLugarId[] {
  const set = new Set(ids);
  const enGrupo = (grupo: ServicioLugarGrupoId) =>
    SERVICIOS_LUGAR.filter((s) => s.grupo === grupo && set.has(s.id)).map((s) => s.id);

  for (const [resumenId, regla] of Object.entries(SERVICIOS_RESUMEN_VISTA) as [
    ServicioLugarId,
    (typeof SERVICIOS_RESUMEN_VISTA)[ServicioLugarId],
  ][]) {
    if (!regla || !set.has(resumenId)) continue;
    const delGrupo = enGrupo(regla.grupo);
    const hayOtro =
      regla.siHayOtro &&
      delGrupo.some((id) => {
        if (id === resumenId) return false;
        if (resumenId === "imagenes_propio" || resumenId === "imagenologia_digital") {
          return IDS_IMAGENES_VISTA.has(id) && id !== resumenId;
        }
        return true;
      });
    if (hayOtro) set.delete(resumenId);
  }
  return [...set];
}

export function servicioResumenOcultoEnVista(
  servicioId: ServicioLugarId,
  seleccionados: string[],
): boolean {
  const ids = filtrarServiciosRedundantesVista(seleccionados.filter((id) => IDS_VALIDOS.has(id)) as ServicioLugarId[]);
  return seleccionados.includes(servicioId) && !ids.includes(servicioId);
}

export function serviciosAgrupadosParaVista(kind: string, ids: string[]): BloqueServiciosVista[] {
  const filtrados = filtrarServiciosRedundantesVista(
    serviciosIdsParaVista(kind, ids).filter((id): id is ServicioLugarId => IDS_VALIDOS.has(id)),
  );
  const porGrupo = new Map<ServicioLugarGrupoId, ServicioLugarId[]>();
  for (const id of filtrados) {
    const def = SERVICIOS_LUGAR.find((s) => s.id === id);
    if (!def) continue;
    const lista = porGrupo.get(def.grupo) ?? [];
    lista.push(id);
    porGrupo.set(def.grupo, lista);
  }

  const salida: BloqueServiciosVista[] = [];
  for (const grupo of SERVICIOS_LUGAR_GRUPOS) {
    const idsGrupo = porGrupo.get(grupo.id);
    if (!idsGrupo?.length) continue;

    if (grupo.id === "terapeuticos") {
      const estudiosFono = idsGrupo.filter((id) => IDS_ESTUDIOS_FONOAUDIOLOGICOS.has(id));
      const otros = idsGrupo.filter((id) => !IDS_ESTUDIOS_FONOAUDIOLOGICOS.has(id));
      if (estudiosFono.length > 0 && otros.length > 0) {
        salida.push({
          titulo: tituloGrupoVista(grupo.id),
          items: [],
          subtitulos: [
            {
              titulo: "Consultorio y rehabilitación",
              items: ordenarEtiquetas(otros.map(etiquetaServicioLugar)),
            },
            {
              titulo: "Estudios",
              items: ordenarEtiquetas(estudiosFono.map(etiquetaServicioLugar)),
            },
          ],
        });
        continue;
      }
    }

    if (grupo.id === "diagnostico") {
      const imagenes = idsGrupo.filter((id) => IDS_IMAGENES_VISTA.has(id));
      const otros = idsGrupo.filter((id) => !IDS_IMAGENES_VISTA.has(id));
      if (imagenes.length > 0 && otros.length > 0) {
        salida.push({
          titulo: tituloGrupoVista(grupo.id),
          items: [],
          subtitulos: [
            { titulo: "Diagnóstico por imágenes", items: ordenarEtiquetas(imagenes.map(etiquetaServicioLugar)) },
            { titulo: "Laboratorio y otros estudios", items: ordenarEtiquetas(otros.map(etiquetaServicioLugar)) },
          ],
        });
        continue;
      }
    }

    salida.push({
      titulo: tituloGrupoVista(grupo.id),
      items: ordenarEtiquetas(idsGrupo.map(etiquetaServicioLugar)),
    });
  }
  return salida;
}