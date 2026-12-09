import { contornoSelloInsignia } from "@/lib/insigniaSello";

export type DatosCartelCompartir = {
  titulo: string;
  subtitulo: string;
  detalle: string;
  urlFicha: string;
  datosVerificados?: boolean;
  /** URL absoluta o data URL (recomendado en OG para no depender de HTTP interno). */
  fotoAbsoluta: string | null;
  mostrarFoto: boolean;
  iniciales: string;
  /** Logo de lugar: object-contain; foto de profesional: cover. */
  modoImagen: "cover" | "contain";
};

export function inicialesDesdeNombre(nombre: string) {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "?";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0] ?? ""}${partes[partes.length - 1][0] ?? ""}`.toUpperCase();
}

import { readFile } from "fs/promises";
import path from "path";

/** @vercel/og (Satori) solo admite TTF/OTF, no WOFF2. */
const NUNITO_400_TTF =
  "https://fonts.gstatic.com/s/nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDLshRTM.ttf";
const NUNITO_700_TTF =
  "https://fonts.gstatic.com/s/nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDFwmRTM.ttf";

function bufferATtf(buf: Buffer): ArrayBuffer {
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}

async function fuentesNunitoLocales() {
  const base = path.join(process.cwd(), "public/fonts");
  const [regular, bold] = await Promise.all([
    readFile(path.join(base, "nunito-400.ttf")),
    readFile(path.join(base, "nunito-700.ttf")),
  ]);
  return [
    { name: "Nunito", data: bufferATtf(regular), weight: 400 as const, style: "normal" as const },
    { name: "Nunito", data: bufferATtf(bold), weight: 700 as const, style: "normal" as const },
  ];
}

async function fuentesNunitoRemotas() {
  const [regular, bold] = await Promise.all([
    fetch(NUNITO_400_TTF, { signal: AbortSignal.timeout(12000) }),
    fetch(NUNITO_700_TTF, { signal: AbortSignal.timeout(12000) }),
  ]);
  if (!regular.ok || !bold.ok) throw new Error("fuentes remotas");
  return [
    {
      name: "Nunito",
      data: await regular.arrayBuffer(),
      weight: 400 as const,
      style: "normal" as const,
    },
    { name: "Nunito", data: await bold.arrayBuffer(), weight: 700 as const, style: "normal" as const },
  ];
}

export async function fuentesNunitoOg() {
  try {
    return await fuentesNunitoLocales();
  } catch {
    return fuentesNunitoRemotas();
  }
}

export async function remotaEsImagen(url: string | null) {
  if (!url) return false;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const tipo = res.headers.get("content-type") ?? "";
    return res.ok && tipo.startsWith("image/");
  } catch {
    return false;
  }
}

function InsigniaVerificacionOg({ pixeles }: { pixeles: number }) {
  return (
    <svg width={pixeles} height={pixeles} viewBox="0 0 56 56">
      <path fill="#1d9bf0" d={contornoSelloInsignia()} />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.5 28 25 35.5 40.5 19.5"
      />
    </svg>
  );
}

function TituloConInsignia({ titulo, verificado, fontSize }: { titulo: string; verificado: boolean; fontSize: number }) {
  const insignia = Math.round(fontSize * 0.92);
  return (
    <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 14, width: "100%" }}>
      <p style={{ fontSize, fontWeight: 700, margin: 0, lineHeight: 1.08, flex: 1 }}>{titulo}</p>
      {verificado ? <div style={{ display: "flex", flexShrink: 0, marginTop: 4 }}><InsigniaVerificacionOg pixeles={insignia} /></div> : null}
    </div>
  );
}

function MarcaCercalud({ compacta = false }: { compacta?: boolean }) {
  const tam = compacta ? 44 : 52;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: compacta ? 12 : 14 }}>
      <div
        style={{
          width: tam,
          height: tam,
          borderRadius: compacta ? 12 : 14,
          background: "#1786cc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: compacta ? 22 : 26,
          fontWeight: 700,
        }}
      >
        C
      </div>
      <p style={{ fontSize: compacta ? 26 : 30, fontWeight: 700, margin: 0, color: "#1786cc" }}>Cercalud</p>
    </div>
  );
}

function BloqueFotoHero({
  datos,
  ancho,
  alto,
}: {
  datos: DatosCartelCompartir;
  ancho: number;
  alto: number;
}) {
  if (datos.mostrarFoto && datos.fotoAbsoluta) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={datos.fotoAbsoluta}
        width={ancho}
        height={alto}
        style={{
          width: ancho,
          height: alto,
          objectFit: datos.modoImagen,
          background: datos.modoImagen === "contain" ? "#ffffff" : "#e8f0f8",
        }}
        alt=""
      />
    );
  }
  return (
    <div
      style={{
        width: ancho,
        height: alto,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(145deg, #d4e3f0 0%, #f4f9fc 100%)",
        fontSize: Math.round(alto * 0.22),
        fontWeight: 700,
        color: "#1786cc",
      }}
    >
      {datos.iniciales}
    </div>
  );
}

/** 1200×1200: cartel para adjuntar en WhatsApp (foto moderada, texto grande). */
export function CartelCuadradoCompartir({ datos }: { datos: DatosCartelCompartir }) {
  const altoFoto = 580;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#f4f9fc",
        fontFamily: "Nunito",
        color: "#12275c",
      }}
    >
      <BloqueFotoHero datos={datos} ancho={1200} alto={altoFoto} />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "32px 44px 40px",
          background: "white",
          borderTop: "4px solid #45c0a8",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <TituloConInsignia titulo={datos.titulo} verificado={Boolean(datos.datosVerificados)} fontSize={52} />
          <p style={{ fontSize: 38, fontWeight: 700, margin: 0, color: "#45c0a8", lineHeight: 1.12 }}>
            {datos.subtitulo}
          </p>
          {datos.detalle ? (
            <p
              style={{
                fontSize: 32,
                fontWeight: 700,
                margin: 0,
                color: "#12275c",
                lineHeight: 1.28,
              }}
            >
              {datos.detalle}
            </p>
          ) : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
          <MarcaCercalud compacta />
          <p style={{ fontSize: 20, margin: 0, color: "#1478c0", wordBreak: "break-all", lineHeight: 1.2 }}>
            {datos.urlFicha}
          </p>
        </div>
      </div>
    </div>
  );
}

/** 1200×630: foto a ancho completo (vista previa de enlace en WhatsApp). */
export function CartelEnlaceCompartir({ datos }: { datos: DatosCartelCompartir }) {
  const anchoFoto = 400;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        background: "#ffffff",
        fontFamily: "Nunito",
        color: "#12275c",
      }}
    >
      <BloqueFotoHero datos={datos} ancho={anchoFoto} alto={630} />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "40px 44px",
          background: "linear-gradient(165deg, #ffffff 0%, #f4f9fc 100%)",
        }}
      >
        <MarcaCercalud />
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <TituloConInsignia titulo={datos.titulo} verificado={Boolean(datos.datosVerificados)} fontSize={48} />
          <p style={{ fontSize: 36, fontWeight: 700, margin: 0, color: "#45c0a8", lineHeight: 1.12 }}>
            {datos.subtitulo}
          </p>
          {datos.detalle ? (
            <p style={{ fontSize: 30, fontWeight: 700, margin: 0, color: "#12275c", lineHeight: 1.28 }}>
              {datos.detalle}
            </p>
          ) : null}
        </div>
        <p style={{ fontSize: 20, margin: 0, color: "#1478c0", wordBreak: "break-all", lineHeight: 1.2 }}>
          {datos.urlFicha}
        </p>
      </div>
    </div>
  );
}