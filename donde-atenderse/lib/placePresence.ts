import { TIPOS_CENTRO_SALUD } from "@/lib/constants";
import { etiquetaLugar } from "@/lib/format";
import { prisma } from "@/lib/prisma";

export const KINDS_SERVICIO_PRESENCIA = ["laboratorio", "imagenes"] as const;
export type KindServicioPresencia = (typeof KINDS_SERVICIO_PRESENCIA)[number];

export type LugarOpcionPresencia = {
  id: string;
  name: string;
  locality: string;
  kind: string;
};

export type VistaVinculoPresencia = {
  placeId: string;
  nombre: string;
  localidad: string;
  kind: string;
  etiquetaTipo: string;
};

export function lugarEsServicioPresencia(kind: string): kind is KindServicioPresencia {
  return (KINDS_SERVICIO_PRESENCIA as readonly string[]).includes(kind);
}

export function lugarEsAnfitrionPresencia(kind: string): boolean {
  return (TIPOS_CENTRO_SALUD as readonly string[]).includes(kind);
}

export function mostrarEditorPresencia(kind: string): boolean {
  return lugarEsServicioPresencia(kind) || lugarEsAnfitrionPresencia(kind);
}

export function tituloPresenciaEnServicio(kind: string): string {
  return kind === "imagenes" ? "Dónde atendés" : "Dónde atendés";
}

export function tituloPresenciaEnAnfitrion(): string {
  return "Laboratorio e imágenes en el lugar";
}

export function descripcionPresenciaEnServicio(): string {
  return "Marcá los centros donde atendés (sanatorios, hospitales, consultorios). Aparece en la ficha pública con enlace a cada lugar.";
}

export function descripcionPresenciaEnAnfitrion(): string {
  return "Elegí laboratorios o centros de imágenes que operan dentro de este centro. En la ficha pública se listan con enlace a cada uno.";
}

async function validarIdsPresencia(
  ids: string[],
  rol: "host" | "service",
): Promise<{ ok: true; ids: string[] } | { ok: false; error: string }> {
  const unicos = [...new Set(ids.map((id) => id.trim()).filter(Boolean))];
  if (!unicos.length) return { ok: true, ids: [] };
  const lugares = await prisma.place.findMany({
    where: { id: { in: unicos } },
    select: { id: true, kind: true },
  });
  if (lugares.length !== unicos.length) {
    return { ok: false, error: "Hay lugares vinculados que ya no existen. Recargá y probá de nuevo." };
  }
  for (const lugar of lugares) {
    if (rol === "host" && !lugarEsAnfitrionPresencia(lugar.kind)) {
      return { ok: false, error: "Solo podés elegir centros de salud como sede." };
    }
    if (rol === "service" && !lugarEsServicioPresencia(lugar.kind)) {
      return { ok: false, error: "Solo podés elegir laboratorios o centros de imágenes." };
    }
  }
  return { ok: true, ids: unicos };
}

export async function sincronizarPresenciaDesdeServicio(servicePlaceId: string, hostPlaceIds: string[]) {
  const validado = await validarIdsPresencia(hostPlaceIds, "host");
  if (!validado.ok) return validado;
  const hosts = validado.ids.filter((id) => id !== servicePlaceId);
  await prisma.$transaction(async (tx) => {
    await tx.placePresence.deleteMany({ where: { servicePlaceId } });
    if (hosts.length) {
      await tx.placePresence.createMany({
        data: hosts.map((hostPlaceId) => ({ servicePlaceId, hostPlaceId })),
      });
    }
  });
  return { ok: true as const };
}

export async function sincronizarPresenciaDesdeAnfitrion(hostPlaceId: string, servicePlaceIds: string[]) {
  const validado = await validarIdsPresencia(servicePlaceIds, "service");
  if (!validado.ok) return validado;
  const servicios = validado.ids.filter((id) => id !== hostPlaceId);
  await prisma.$transaction(async (tx) => {
    await tx.placePresence.deleteMany({ where: { hostPlaceId } });
    if (servicios.length) {
      await tx.placePresence.createMany({
        data: servicios.map((servicePlaceId) => ({ servicePlaceId, hostPlaceId })),
      });
    }
  });
  return { ok: true as const };
}

export async function sincronizarPresenciaLugar(placeId: string, kind: string, presenciaLugares: string[]) {
  if (lugarEsServicioPresencia(kind)) {
    return sincronizarPresenciaDesdeServicio(placeId, presenciaLugares);
  }
  if (lugarEsAnfitrionPresencia(kind)) {
    return sincronizarPresenciaDesdeAnfitrion(placeId, presenciaLugares);
  }
  return { ok: true as const };
}

export async function idsPresenciaParaEditor(placeId: string, kind: string): Promise<string[]> {
  if (lugarEsServicioPresencia(kind)) {
    const filas = await prisma.placePresence.findMany({
      where: { servicePlaceId: placeId },
      select: { hostPlaceId: true },
      orderBy: { hostPlaceId: "asc" },
    });
    return filas.map((fila) => fila.hostPlaceId);
  }
  if (lugarEsAnfitrionPresencia(kind)) {
    const filas = await prisma.placePresence.findMany({
      where: { hostPlaceId: placeId },
      select: { servicePlaceId: true },
      orderBy: { servicePlaceId: "asc" },
    });
    return filas.map((fila) => fila.servicePlaceId);
  }
  return [];
}

export async function cargarOpcionesPresencia(placeId: string, kind: string): Promise<LugarOpcionPresencia[]> {
  if (lugarEsServicioPresencia(kind)) {
    return prisma.place.findMany({
      where: {
        published: true,
        kind: { in: [...TIPOS_CENTRO_SALUD] },
        id: { not: placeId },
      },
      select: { id: true, name: true, locality: true, kind: true },
      orderBy: [{ locality: "asc" }, { name: "asc" }],
    });
  }
  if (lugarEsAnfitrionPresencia(kind)) {
    return prisma.place.findMany({
      where: {
        published: true,
        kind: { in: [...KINDS_SERVICIO_PRESENCIA] },
        id: { not: placeId },
      },
      select: { id: true, name: true, locality: true, kind: true },
      orderBy: [{ locality: "asc" }, { name: "asc" }],
    });
  }
  return [];
}

export async function vinculosPresenciaPublicos(
  placeId: string,
  kind: string,
): Promise<{ sedesDondeAtiende: VistaVinculoPresencia[]; serviciosEnCentro: VistaVinculoPresencia[] }> {
  const aVista = (lugar: { id: string; name: string; locality: string; kind: string }): VistaVinculoPresencia => ({
    placeId: lugar.id,
    nombre: lugar.name,
    localidad: lugar.locality,
    kind: lugar.kind,
    etiquetaTipo: etiquetaLugar(lugar.kind),
  });

  if (lugarEsServicioPresencia(kind)) {
    const filas = await prisma.placePresence.findMany({
      where: { servicePlaceId: placeId, hostPlace: { published: true } },
      include: { hostPlace: { select: { id: true, name: true, locality: true, kind: true } } },
      orderBy: { hostPlace: { locality: "asc" } },
    });
    return {
      sedesDondeAtiende: filas.map((fila) => aVista(fila.hostPlace)),
      serviciosEnCentro: [],
    };
  }

  if (lugarEsAnfitrionPresencia(kind)) {
    const filas = await prisma.placePresence.findMany({
      where: { hostPlaceId: placeId, servicePlace: { published: true } },
      include: { servicePlace: { select: { id: true, name: true, locality: true, kind: true } } },
      orderBy: { servicePlace: { name: "asc" } },
    });
    return {
      sedesDondeAtiende: [],
      serviciosEnCentro: filas.map((fila) => aVista(fila.servicePlace)),
    };
  }

  return { sedesDondeAtiende: [], serviciosEnCentro: [] };
}