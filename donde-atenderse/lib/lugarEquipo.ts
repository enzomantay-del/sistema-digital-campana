import { canonicaEspecialidad, especialidadesDesdeCampo } from "./especialidades";
import { textoEstudiosFonoaudiologicos } from "./estudiosFonoaudiologicos";
import {
  estudiosFonoaudiologicosDesdeEnfoque,
  filtrarSubespecialidadesValidas,
  resumenEnfoquesTexto,
  subespecialidadesDesdeCampo,
} from "./subespecialidades";
import { prisma } from "./prisma";
import { filtroProfesionalPublico } from "./publico";
import { lineasHorarioAtencion } from "./horarioTexto";
import { datosActualizadosRecientes, fechaMasReciente } from "./verificacion";

export type ProfesionalEnLugar = {
  id: string;
  fullName: string;
  specialty: string;
  area: string;
  photoUrl: string;
  whatsapp: string;
  license: string;
  horarioLineas: string[];
  datosVerificados: boolean;
  enfoqueResumen: string;
  estudiosResumen: string;
};

function horarioEnLugar(fila: {
  professionalScheduleNote: string;
  professionalDays: string;
  professionalTime: string;
  professionalShift: string;
}) {
  return lineasHorarioAtencion({
    scheduleNote: fila.professionalScheduleNote,
    days: fila.professionalDays,
    time: fila.professionalTime,
    shift: fila.professionalShift,
  });
}

export function filaAProfesionalEnLugar(
  fila: {
    professionalScheduleNote: string;
    professionalDays: string;
    professionalTime: string;
    professionalShift: string;
    professionalUpdatedAt: Date | null;
    professional: {
      id: string;
      fullName: string;
      specialty: string;
      specialties: string;
      subspecialties: string;
      area: string;
      photoUrl: string;
      whatsapp: string;
      license: string;
      updatedAt: Date;
    };
  },
): ProfesionalEnLugar {
  const madres = especialidadesDePersona(fila.professional);
  const paresEnfoque = filtrarSubespecialidadesValidas(
    madres,
    subespecialidadesDesdeCampo(fila.professional.subspecialties),
  );
  return {
    id: fila.professional.id,
    fullName: fila.professional.fullName,
    specialty: madres.join(" · "),
    enfoqueResumen: resumenEnfoquesTexto(paresEnfoque, 2),
    estudiosResumen: textoEstudiosFonoaudiologicos(estudiosFonoaudiologicosDesdeEnfoque(paresEnfoque)),
    area: fila.professional.area,
    photoUrl: fila.professional.photoUrl.trim(),
    whatsapp: fila.professional.whatsapp.trim(),
    license: fila.professional.license.trim(),
    horarioLineas: horarioEnLugar(fila),
    datosVerificados: datosActualizadosRecientes(
      fechaMasReciente(fila.professional.updatedAt, fila.professionalUpdatedAt),
    ),
  };
}

function especialidadesDePersona(persona: { specialty: string; specialties?: string }) {
  const lista = especialidadesDesdeCampo(persona.specialties);
  if (lista.length) return lista;
  return persona.specialty.trim() ? [persona.specialty.trim()] : ["Especialidad sin cargar"];
}

export function agruparPorEspecialidad(lista: ProfesionalEnLugar[]) {
  const mapa = new Map<string, { etiqueta: string; pros: ProfesionalEnLugar[] }>();
  for (const persona of lista) {
    const etiquetas = persona.specialty.includes("·")
      ? persona.specialty.split("·").map((t) => t.trim())
      : [persona.specialty];
    for (const etiqueta of etiquetas) {
      const clave = canonicaEspecialidad(etiqueta);
      const actual = mapa.get(clave) ?? { etiqueta, pros: [] };
      if (!actual.pros.some((p) => p.id === persona.id)) actual.pros.push(persona);
      mapa.set(clave, actual);
    }
  }
  return [...mapa.entries()]
    .map(([, valor]) => [valor.etiqueta, valor.pros] as const)
    .sort(([a], [b]) => a.localeCompare(b, "es"));
}

/** Incluye el listado cargado por secretaría aunque aún no haya profesional en esa especialidad. */
export function agruparEspecialidadesPublicasLugar(
  especialidadesInstitucionales: string[],
  lista: ProfesionalEnLugar[],
) {
  const mapa = new Map<string, { etiqueta: string; pros: ProfesionalEnLugar[] }>();
  for (const [etiqueta, pros] of agruparPorEspecialidad(lista)) {
    mapa.set(canonicaEspecialidad(etiqueta), { etiqueta, pros });
  }
  for (const esp of especialidadesInstitucionales) {
    const clave = canonicaEspecialidad(esp);
    const actual = mapa.get(clave);
    if (actual) actual.etiqueta = esp;
    else mapa.set(clave, { etiqueta: esp, pros: [] });
  }
  if (especialidadesInstitucionales.length > 0) {
    const vistos = new Set<string>();
    const ordenadas: [string, ProfesionalEnLugar[]][] = [];
    for (const esp of especialidadesInstitucionales) {
      const clave = canonicaEspecialidad(esp);
      if (vistos.has(clave)) continue;
      vistos.add(clave);
      const grupo = mapa.get(clave);
      ordenadas.push([grupo?.etiqueta ?? esp, grupo?.pros ?? []]);
    }
    for (const [clave, grupo] of [...mapa.entries()].sort(([, a], [, b]) =>
      a.etiqueta.localeCompare(b.etiqueta, "es"),
    )) {
      if (!vistos.has(clave)) ordenadas.push([grupo.etiqueta, grupo.pros]);
    }
    return ordenadas;
  }
  return [...mapa.values()]
    .map((g) => [g.etiqueta, g.pros] as const)
    .sort(([a], [b]) => a.localeCompare(b, "es"));
}

export async function equipoPublicadoEnLugar(placeId: string) {
  const filas = await prisma.attendance.findMany({
    where: { placeId, professional: filtroProfesionalPublico() },
    include: { professional: true },
    orderBy: [{ professional: { specialty: "asc" } }, { professional: { fullName: "asc" } }],
  });

  const profesionalesDetalle = filas.map(filaAProfesionalEnLugar);
  const vistos = new Set<string>();
  const profesionales = filas
    .map((fila) => fila.professional)
    .filter((persona) => {
      if (vistos.has(persona.id)) return false;
      vistos.add(persona.id);
      return true;
    });

  const especialidades = Array.from(
    new Set(
      filas.flatMap((fila) =>
        especialidadesDePersona({
          specialty: fila.professional.specialty,
          specialties: fila.professional.specialties,
        }),
      ),
    ),
  ).sort((a, b) => a.localeCompare(b, "es"));

  return { profesionales, profesionalesDetalle, especialidades, cantidad: profesionales.length };
}