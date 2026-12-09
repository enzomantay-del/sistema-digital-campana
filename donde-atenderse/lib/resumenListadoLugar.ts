import { especialidadesDesdeCampo } from "@/lib/especialidades";
import {
  etiquetasServiciosLugar,
  filtrarServiciosRedundantesVista,
  serviciosIdsDesdeCampo,
  serviciosIdsParaVista,
  type ServicioLugarId,
} from "@/lib/placeServices";
import { resumenEstudios } from "@/lib/resumenEstudios";

function claveItem(texto: string) {
  return texto.trim().toLowerCase();
}

/** Ítems únicos para la tarjeta del listado: servicios (admin), estudios legacy y especialidades institucionales. */
export function itemsResumenListadoLugar(input: {
  kind: string;
  services?: string | null;
  specialties?: string | null;
  studies: { name: string }[];
}): string[] {
  const ids = serviciosIdsParaVista(
    input.kind,
    serviciosIdsDesdeCampo(input.services ?? ""),
  ).filter((id): id is ServicioLugarId => Boolean(id));
  const filtrados = filtrarServiciosRedundantesVista(ids);
  const deServicios = etiquetasServiciosLugar(filtrados);
  const deEstudios = input.studies.map((estudio) => estudio.name.trim()).filter(Boolean);
  const deEspecialidades = especialidadesDesdeCampo(input.specialties);

  const vistos = new Set<string>();
  const salida: string[] = [];
  for (const item of [...deServicios, ...deEstudios, ...deEspecialidades]) {
    const clave = claveItem(item);
    if (!clave || vistos.has(clave)) continue;
    vistos.add(clave);
    salida.push(item);
  }
  return salida.sort((a, b) => a.localeCompare(b, "es"));
}

export function textoResumenListadoLugar(
  input: Parameters<typeof itemsResumenListadoLugar>[0],
  maxVisibles = 4,
): string {
  return resumenEstudios(itemsResumenListadoLugar(input), maxVisibles);
}

export function lugarTieneContenidoListadoEstudios(input: {
  kind: string;
  services?: string | null;
  specialties?: string | null;
  studies: { name: string }[];
}): boolean {
  if (input.kind === "imagenes" || input.kind === "laboratorio") return true;
  return itemsResumenListadoLugar(input).length > 0;
}

/** Texto indexable en búsqueda de lugares. */
export function textoBuscableListadoLugar(input: Parameters<typeof itemsResumenListadoLugar>[0]): string {
  return itemsResumenListadoLugar(input).join(" ");
}