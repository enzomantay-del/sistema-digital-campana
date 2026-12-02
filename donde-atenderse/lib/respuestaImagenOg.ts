import { ImageResponse } from "next/og";
import type { ReactElement } from "react";
import { fuentesNunitoOg } from "@/lib/ogCartel";

export async function imagenOgDesdeCartel(elemento: ReactElement, width: number, height: number) {
  const fonts = await fuentesNunitoOg();
  return new ImageResponse(elemento, {
    width,
    height,
    fonts,
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "Content-Type": "image/png",
    },
  });
}