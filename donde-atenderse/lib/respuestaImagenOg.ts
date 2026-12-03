import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import { fuentesNunitoOg } from "@/lib/ogCartel";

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