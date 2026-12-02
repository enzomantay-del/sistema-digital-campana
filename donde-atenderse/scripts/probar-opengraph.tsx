import { writeFileSync } from "fs";
import React from "react";
import { ImageResponse } from "next/og";
import { CartelEnlaceCompartir, fuentesNunitoOg } from "@/lib/ogCartel";

async function main() {
  const fonts = await fuentesNunitoOg();
  console.log("fonts ok", fonts.map((f) => ({ w: f.weight, bytes: f.data.byteLength })));

  const cartel = {
    titulo: "Dr. Test",
    subtitulo: "Cardio",
    detalle: "JA",
    urlFicha: "https://cercalud.netlify.app",
    fotoAbsoluta: null,
    mostrarFoto: false,
    iniciales: "TE",
    modoImagen: "cover" as const,
  };

  const res = new ImageResponse(<CartelEnlaceCompartir datos={cartel} />, {
    width: 1200,
    height: 630,
    fonts,
  });
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync("/tmp/og-script.png", buf);
  console.log("ImageResponse ok", buf.length);
}

main().catch((e) => {
  console.error("ERR", e);
  if (e.cause) console.error("cause", e.cause);
  process.exit(1);
});