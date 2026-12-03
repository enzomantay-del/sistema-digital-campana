import { NextResponse } from "next/server";
import { esAdmin, usuarioActual } from "@/lib/auth";
import { mostrarDatosEjemplo } from "@/lib/config";
import type { CarpetaImagen } from "@/lib/almacenamientoImagen";
import { leerImagenEntidad, versionDesdeBytes } from "@/lib/almacenamientoImagen";
import { puedeEditarProfesional } from "@/lib/permisosProfesional";
import { prisma } from "@/lib/prisma";

function carpetaValida(valor: string): valor is CarpetaImagen {
  return valor === "logos" || valor === "profesionales";
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ carpeta: string; id: string }> },
) {
  const { carpeta, id } = await params;
  if (!carpetaValida(carpeta) || !id || id.length > 64) {
    return new NextResponse(null, { status: 404 });
  }

  let visibleEnWeb = false;

  if (carpeta === "profesionales") {
    const persona = await prisma.professional.findUnique({
      where: { id },
      select: { published: true, example: true },
    });
    if (!persona) {
      return new NextResponse(null, { status: 404 });
    }
    visibleEnWeb = persona.published && (!persona.example || mostrarDatosEjemplo());
    if (!visibleEnWeb) {
      const user = await usuarioActual();
      if (!user || !(await puedeEditarProfesional(user, id))) {
        return new NextResponse(null, { status: 404 });
      }
    }
  }

  if (carpeta === "logos") {
    const lugar = await prisma.place.findUnique({
      where: { id },
      select: { published: true },
    });
    if (!lugar) {
      return new NextResponse(null, { status: 404 });
    }
    visibleEnWeb = lugar.published;
    if (!visibleEnWeb) {
      const user = await usuarioActual();
      const puede =
        user &&
        (esAdmin(user) || user.places.some((item) => item.placeId === id) || (await puedeEditarLugarBorrador(user, id)));
      if (!puede) {
        return new NextResponse(null, { status: 404 });
      }
    }
  }

  const imagen = await leerImagenEntidad(carpeta, id);
  if (!imagen) {
    return new NextResponse(null, { status: 404 });
  }

  const etag = `"img-${versionDesdeBytes(imagen.contenido)}"`;
  const ifNoneMatch = request.headers.get("if-none-match");
  if (ifNoneMatch === etag) {
    const cache =
      visibleEnWeb
        ? "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400"
        : "private, no-cache";
    return new NextResponse(null, { status: 304, headers: { ETag: etag, "Cache-Control": cache } });
  }

  const cacheControl = visibleEnWeb
    ? "public, max-age=604800, s-maxage=2592000, stale-while-revalidate=86400"
    : "private, no-cache, must-revalidate";

  return new NextResponse(new Uint8Array(imagen.contenido), {
    headers: {
      "Content-Type": imagen.tipoMime,
      "Cache-Control": cacheControl,
      ETag: etag,
    },
  });
}

async function puedeEditarLugarBorrador(user: NonNullable<Awaited<ReturnType<typeof usuarioActual>>>, placeId: string) {
  const lugar = await prisma.place.findUnique({
    where: { id: placeId },
    select: { suggestedById: true, published: true },
  });
  return Boolean(lugar && !lugar.published && lugar.suggestedById === user.id);
}