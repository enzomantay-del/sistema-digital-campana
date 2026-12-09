import { mostrarDatosEjemplo, urlSitioPublico } from "@/lib/config";
import { etiquetaLugar } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { lugarVerificadoEnListado } from "@/lib/verificacion";

export type DatosCompartirLugar = {
  id: string;
  nombre: string;
  tipo: string;
  localidad: string;
  direccion: string;
  imagenAbsoluta: string | null;
  estampaFicha: number;
  datosVerificados: boolean;
};

export async function datosLugarPublicado(id: string): Promise<DatosCompartirLugar | null> {
  const lugar = await prisma.place.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      kind: true,
      locality: true,
      address: true,
      logoUrl: true,
      updatedAt: true,
      published: true,
      example: true,
      attendances: {
        where: { professional: { published: true } },
        select: { placeUpdatedAt: true },
      },
    },
  });
  if (!lugar || !lugar.published || lugar.kind === "farmacia" || (!mostrarDatosEjemplo() && lugar.example)) {
    return null;
  }

  const base = urlSitioPublico();
  let imagenAbsoluta: string | null = null;
  const logo = lugar.logoUrl?.trim();
  if (logo) {
    imagenAbsoluta = logo.startsWith("http") ? logo : `${base}${logo.startsWith("/") ? logo : `/${logo}`}`;
  } else {
    imagenAbsoluta = `${base}/api/imagen/logos/${lugar.id}`;
  }

  return {
    id: lugar.id,
    nombre: lugar.name.trim(),
    tipo: etiquetaLugar(lugar.kind),
    localidad: lugar.locality.trim(),
    direccion: lugar.address?.trim() ?? "",
    imagenAbsoluta,
    estampaFicha: lugar.updatedAt.getTime(),
    datosVerificados: lugarVerificadoEnListado({
      updatedAt: lugar.updatedAt,
      attendances: lugar.attendances,
    }),
  };
}

export function detalleCartelLugar(datos: Pick<DatosCompartirLugar, "direccion" | "localidad">) {
  const partes = [datos.direccion, datos.localidad].filter(Boolean);
  return partes.length > 0 ? partes.join(" · ") : "Contacto y profesionales en Cercalud";
}