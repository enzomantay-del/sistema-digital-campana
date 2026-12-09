import { ImageResponse } from "next/og";
import type { ReactElement, ReactNode } from "react";
import { fuentesNunitoOg, type DatosCartelCompartir } from "@/lib/ogCartel";

export async function imagenOgDesdeCartel(elemento: ReactElement, width: number, height: number) {
  try {
    const fonts = await fuentesNunitoOg();
    return new ImageResponse(elemento, {
      width,
      height,
      fonts,
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=1800, stale-while-revalidate=60",
        "Content-Type": "image/png",
      },
    });
  } catch (error) {
    console.error("[opengraph] no se pudo generar la imagen", error);
    return new Response("Error generando vista previa", { status: 500 });
  }
}

/** Si falla el cartel con foto (Satori), reintenta con iniciales para que WhatsApp siempre tenga imagen. */
export async function imagenCartelConRespaldo(
  fabrica: (datos: DatosCartelCompartir) => ReactNode,
  datos: DatosCartelCompartir,
  width: number,
  height: number,
) {
  const respuesta = await imagenOgDesdeCartel(fabrica(datos) as ReactElement, width, height);
  if (respuesta.status === 200 || !datos.mostrarFoto) return respuesta;
  const sinFoto: DatosCartelCompartir = { ...datos, mostrarFoto: false, fotoAbsoluta: null };
  return imagenOgDesdeCartel(fabrica(sinFoto) as ReactElement, width, height);
}