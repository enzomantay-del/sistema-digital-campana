import { etiquetaEspecialidades, especialidadesDesdeCampo } from "./especialidades";
import { textoEstudiosFonoaudiologicos } from "./estudiosFonoaudiologicos";
import {
  agruparSubespecialidades,
  enfoqueSinEstudiosFonoaudiologicos,
  estudiosFonoaudiologicosDesdeEnfoque,
  filtrarSubespecialidadesValidas,
  resumenEnfoquesTexto,
  subespecialidadesDesdeCampo,
} from "./subespecialidades";
import { etiquetaArea, etiquetaTurno, fecha, textoPrecio } from "./format";
import { lineasHorarioLegacy, textoHorarioUnido } from "./horarioTexto";
import { datosActualizadosRecientes, fechaMasReciente } from "./verificacion";
import { ObrasModoLugar, obrasModoEfectivo, presentacionObrasLugar } from "./placeObras";
import {
  etiquetasServiciosLugar,
  serviciosAgrupadosParaVista,
  serviciosIdsDesdeCampo,
  serviciosIdsParaVista,
  type BloqueServiciosVista,
} from "./placeServices";
import { fraseActualizacionDirectorio, fraseActualizacionLineaHorario } from "./actualizacionFicha";
import { lineasHorarioLugar, textoHorarioLugarPublico } from "./placeSchedule";
import { lineaHorario, ordenarTurnos, type FilaHorario, type LineaHorario } from "./schedule";

export type VistaLinea = LineaHorario & {
  detalle: string;
  actualizacion: string;
  conflictoTexto: string;
  rotulo: string;
  personaId?: string;
  obras: string[];
};

export type VistaTurnoEnSede = { shift: string; titulo: string; lineas: VistaLinea[] };

export type VistaSedeProfesional = {
  placeId: string;
  placeName: string;
  locality: string;
  placeWhatsapp?: string;
  placePhone?: string;
  obras: string[];
  turnos: VistaTurnoEnSede[];
};

export type VistaEnfoqueProfesional = { madre: string; subs: string[] };

export type VistaProfesional = {
  nombre: string;
  especialidad: string;
  especialidades: string[];
  enfoques: VistaEnfoqueProfesional[];
  /** Texto breve para listados (máx. unos pocos enfoques). */
  resumenEnfoque: string;
  /** Estudios de consultorio (fonoaudiología): audiometría, etc. */
  estudiosConsultorio: string[];
  resumenEstudios: string;
  /** Código interno del área (cuerpo, mental, odontología) para íconos. */
  areaCodigo: string;
  area: string;
  matricula: string;
  fotoUrl: string;
  precio: string;
  precioFecha: string;
  whatsapp: string;
  telefono: string;
  agendaWhatsapp: string;
  agendaTelefono: string;
  obras: string[];
  actualizacion: string;
  datosVerificados: boolean;
  /** Agrupado por sede (ficha pública). */
  sedes: VistaSedeProfesional[];
  /** Agrupado por turno (listados y compatibilidad). */
  bloques: VistaTurnoEnSede[];
};

export type VistaLugar = {
  nombre: string;
  tipo: string;
  kind: string;
  localidad: string;
  direccion: string;
  logoUrl: string;
  whatsapp: string;
  telefono: string;
  scheduleNote: string;
  horarioLugar: string;
  horarioLineas: string[];
  obras: string[];
  obrasMode: ObrasModoLugar;
  obrasNota: string | null;
  mostrarObrasLista: boolean;
  atencionSistemaPublico: boolean;
  placeId: string;
  cantidadProfesionales: number;
  /** Listado institucional (panel secretaría → especialidades del lugar). */
  especialidadesDelLugar: string[];
  /** Lo que se muestra en la ficha: institucional si existe; si no, las del equipo. */
  especialidadesEnFicha: string[];
  especialidades: string[];
  actualizacion: string;
  datosVerificados: boolean;
  servicios: string[];
  serviciosPorCategoria: BloqueServiciosVista[];
  sedesDondeAtiende: { placeId: string; nombre: string; localidad: string; etiquetaTipo: string }[];
  serviciosEnCentro: { placeId: string; nombre: string; localidad: string; etiquetaTipo: string }[];
  estudios: { nombre: string; preparacion: string; atencion: string }[];
  bloques: { shift: string; titulo: string; lineas: VistaLinea[] }[];
};

function conflictoTexto(linea: LineaHorario) {
  if (!linea.conflict) return "";
  const cuando = linea.conflict.updatedAt ? ` el ${fecha(linea.conflict.updatedAt)}` : "";
  const detalle = textoHorarioUnido(
    lineasHorarioLegacy(linea.conflict.days, linea.conflict.time, linea.conflict.shift),
  );
  const turno = etiquetaTurno(linea.conflict.shift);
  const dato = [turno, detalle].filter(Boolean).join(", ");
  return `${linea.placeName} cargó otra cosa${cuando}${dato ? `: ${dato}` : ""}.`;
}

function decorar(
  linea: LineaHorario,
  nombreProfesional: string,
  rotulo: string,
  personaId?: string,
  fallbackProfesional?: { role?: string | null; context?: string | null },
): VistaLinea {
  const lineas =
    linea.horarioLineas.length > 0
      ? linea.horarioLineas
      : lineasHorarioLegacy(linea.days, linea.time, linea.shift);
  const detalle = textoHorarioUnido(lineas);
  return {
    ...linea,
    horarioLineas: lineas,
    detalle,
    actualizacion: fraseActualizacionLineaHorario(linea.updatedAt, linea.source, {
      professionalUpdatedByRole: linea.professionalUpdatedByRole,
      professionalUpdatedByContext: linea.professionalUpdatedByContext,
      placeUpdatedByRole: linea.placeUpdatedByRole,
      placeUpdatedByContext: linea.placeUpdatedByContext,
      placeName: linea.placeName,
      professionalName: nombreProfesional,
      fallbackProfessionalRole: fallbackProfesional?.role,
      fallbackProfessionalContext: fallbackProfesional?.context,
    }),
    conflictoTexto: conflictoTexto(linea),
    rotulo,
    personaId,
    obras: linea.obrasLugar ?? [],
  };
}

function bloques(lineas: VistaLinea[]) {
  const grupos = new Map<string, VistaLinea[]>();
  for (const linea of ordenarTurnos(lineas)) {
    const lista = grupos.get(linea.shift) ?? [];
    lista.push(linea);
    grupos.set(linea.shift, lista);
  }
  return [...grupos.entries()].map(([shift, items]) => ({
    shift,
    titulo: etiquetaTurno(shift) || "Horario",
    lineas: items,
  }));
}

function sedesPorLugar(lineas: VistaLinea[]): VistaSedeProfesional[] {
  const porLugar = new Map<string, VistaLinea[]>();
  const ordenLugares: string[] = [];
  for (const linea of lineas) {
    if (!porLugar.has(linea.placeId)) ordenLugares.push(linea.placeId);
    const lista = porLugar.get(linea.placeId) ?? [];
    lista.push(linea);
    porLugar.set(linea.placeId, lista);
  }
  return ordenLugares.map((placeId) => {
    const items = porLugar.get(placeId) ?? [];
    const ref = items[0];
    const obras = [...new Set(items.flatMap((item) => item.obras))].sort((a, b) => a.localeCompare(b, "es"));
    return {
      placeId,
      placeName: ref.placeName,
      locality: ref.locality,
      placeWhatsapp: ref.placeWhatsapp,
      placePhone: ref.placePhone,
      obras,
      turnos: bloques(items),
    };
  });
}

export function armarVistaProfesional(input: {
  updatedByRole?: string | null;
  updatedByContext?: string | null;
  fullName: string;
  specialty: string;
  specialties?: string | null;
  subspecialties?: string | null;
  area: string;
  license: string;
  photoUrl?: string;
  price: string;
  priceUpdatedAt: Date | null;
  whatsapp: string;
  phone: string;
  agendaWhatsapp?: string;
  agendaPhone?: string;
  obras?: string[];
  updatedAt: Date | null;
  filas: FilaHorario[];
}): VistaProfesional {
  const nombre = input.fullName.trim() || "Sin nombre";
  const lineas = input.filas
    .map(lineaHorario)
    .filter((linea): linea is LineaHorario => Boolean(linea))
    .map((linea) =>
      decorar(linea, nombre, linea.placeName, undefined, {
        role: input.updatedByRole,
        context: input.updatedByContext,
      }),
    );
  const ultima = lineas.reduce<Date | null>((max, linea) => {
    if (!linea.updatedAt) return max;
    if (!max || linea.updatedAt > max) return linea.updatedAt;
    return max;
  }, null) ?? input.updatedAt;
  const listaEspecialidades =
    especialidadesDesdeCampo(input.specialties).length > 0
      ? especialidadesDesdeCampo(input.specialties)
      : input.specialty.trim()
        ? [input.specialty.trim()]
        : [];
  const paresEnfoque = filtrarSubespecialidadesValidas(
    listaEspecialidades,
    subespecialidadesDesdeCampo(input.subspecialties),
  );
  const paresClinicos = enfoqueSinEstudiosFonoaudiologicos(paresEnfoque);
  const estudiosConsultorio = estudiosFonoaudiologicosDesdeEnfoque(paresEnfoque);
  const enfoques = agruparSubespecialidades(paresClinicos);
  return {
    nombre,
    especialidades: listaEspecialidades,
    enfoques,
    resumenEnfoque: resumenEnfoquesTexto(paresEnfoque),
    estudiosConsultorio,
    resumenEstudios: textoEstudiosFonoaudiologicos(estudiosConsultorio),
    especialidad: etiquetaEspecialidades(listaEspecialidades, input.specialty),
    areaCodigo: input.area,
    area: etiquetaArea(input.area),
    matricula: input.license.trim(),
    fotoUrl: input.photoUrl?.trim() ?? "",
    precio: textoPrecio(input.price),
    precioFecha: input.price.trim() ? fecha(input.priceUpdatedAt) : "",
    whatsapp: input.whatsapp.trim(),
    telefono: input.phone.trim(),
    agendaWhatsapp: input.agendaWhatsapp?.trim() ?? "",
    agendaTelefono: input.agendaPhone?.trim() ?? "",
    obras: input.obras?.length
      ? input.obras
      : [...new Set(lineas.flatMap((linea) => linea.obrasLugar ?? []))].sort((a, b) => a.localeCompare(b, "es")),
    actualizacion: fraseActualizacionDirectorio(
      fechaMasReciente(ultima, input.updatedAt),
      input.updatedByRole,
      input.updatedByContext,
      { professionalName: nombre },
    ),
    datosVerificados: datosActualizadosRecientes(
      fechaMasReciente(input.updatedAt, ...input.filas.map((fila) => fila.professionalUpdatedAt)),
    ),
    sedes: sedesPorLugar(lineas),
    bloques: bloques(lineas),
  };
}

export function armarVistaLugar(input: {
  updatedByRole?: string | null;
  updatedByContext?: string | null;
  placeId: string;
  name: string;
  kind: string;
  locality: string;
  address: string;
  logoUrl?: string;
  whatsapp: string;
  phone: string;
  scheduleNote: string;
  obrasMode?: string | null;
  obras: string[];
  cantidadProfesionales: number;
  especialidades: string[];
  specialtiesPlace?: string | null;
  updatedAt: Date | null;
  services?: string | null;
  servicios?: string[];
  sedesDondeAtiende?: VistaLugar["sedesDondeAtiende"];
  serviciosEnCentro?: VistaLugar["serviciosEnCentro"];
  studies: { name: string; preparation: string; attention: string }[];
  filas: (FilaHorario & { professionalName: string; professionalId: string })[];
}): VistaLugar {
  const modo = obrasModoEfectivo(input.kind, input.obrasMode);
  const obrasPresentacion = presentacionObrasLugar(modo, input.obras);
  const lineas = input.filas.flatMap((fila) => {
    const linea = lineaHorario(fila);
    return linea
      ? [
          decorar(linea, fila.professionalName, fila.professionalName, fila.professionalId, {
            role: fila.professionalUpdatedByRole,
            context: fila.professionalUpdatedByContext,
          }),
        ]
      : [];
  });
  return {
    nombre: input.name,
    tipo: input.kind,
    kind: input.kind,
    localidad: input.locality,
    direccion: input.address.trim(),
    logoUrl: input.logoUrl?.trim() ?? "",
    whatsapp: input.whatsapp.trim(),
    telefono: input.phone.trim(),
    scheduleNote: input.scheduleNote,
    horarioLugar: textoHorarioLugarPublico(input.scheduleNote),
    horarioLineas: lineasHorarioLugar(input.scheduleNote),
    obras: obrasPresentacion.mostrarLista ? input.obras : [],
    obrasMode: modo,
    obrasNota: obrasPresentacion.nota,
    mostrarObrasLista: obrasPresentacion.mostrarLista,
    atencionSistemaPublico: obrasPresentacion.atencionSistemaPublico,
    placeId: input.placeId,
    cantidadProfesionales: input.cantidadProfesionales,
    especialidadesDelLugar: (() => {
      const delLugar = especialidadesDesdeCampo(input.specialtiesPlace).sort((a, b) =>
        a.localeCompare(b, "es"),
      );
      return delLugar;
    })(),
    especialidadesEnFicha: (() => {
      const delLugar = especialidadesDesdeCampo(input.specialtiesPlace);
      if (delLugar.length > 0) {
        return [...new Set(delLugar)].sort((a, b) => a.localeCompare(b, "es"));
      }
      return [...new Set(input.especialidades)].sort((a, b) => a.localeCompare(b, "es"));
    })(),
    especialidades: [
      ...new Set([
        ...especialidadesDesdeCampo(input.specialtiesPlace),
        ...input.especialidades,
      ]),
    ].sort((a, b) => a.localeCompare(b, "es")),
    actualizacion: fraseActualizacionDirectorio(input.updatedAt, input.updatedByRole, input.updatedByContext),
    datosVerificados: datosActualizadosRecientes(
      fechaMasReciente(input.updatedAt, ...input.filas.map((fila) => fila.placeUpdatedAt)),
    ),
    servicios: etiquetasServiciosLugar(
      serviciosIdsParaVista(
        input.kind,
        input.servicios ?? serviciosIdsDesdeCampo(input.services ?? ""),
      ),
    ),
    serviciosPorCategoria: serviciosAgrupadosParaVista(
      input.kind,
      input.servicios ?? serviciosIdsDesdeCampo(input.services ?? ""),
    ),
    sedesDondeAtiende: input.sedesDondeAtiende ?? [],
    serviciosEnCentro: input.serviciosEnCentro ?? [],
    estudios: input.studies
      .filter((estudio) => estudio.name.trim())
      .map((estudio) => ({
        nombre: estudio.name.trim(),
        preparacion: estudio.preparation.trim(),
        atencion: estudio.attention === "turno" ? "Con turno" : estudio.attention === "orden" ? "Por orden de llegada" : "",
      })),
    bloques: bloques(lineas),
  };
}
