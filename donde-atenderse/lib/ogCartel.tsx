export type DatosCartelCompartir = {
  titulo: string;
  subtitulo: string;
  detalle: string;
  urlFicha: string;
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

const NUNITO_LATIN_WOFF2 = "https://fonts.gstatic.com/s/nunito/v32/XRXV3I6Li01BKof4N-yGbss.woff2";
const NUNITO_BOLD_TTF = "https://fonts.gstatic.com/s/nunito/v32/XRXI3I6Li01BKofiOc5wtlZ2di8HDFwmRTM.ttf";

async function descargarFuente(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!res.ok) throw new Error(`fuente ${res.status}`);
  return res.arrayBuffer();
}

export async function fuentesNunitoOg() {
  const [regular, bold] = await Promise.all([descargarFuente(NUNITO_LATIN_WOFF2), descargarFuente(NUNITO_BOLD_TTF)]);
  return [
    { name: "Nunito", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Nunito", data: bold, weight: 700 as const, style: "normal" as const },
  ];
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

/** 1200×1200: foto alta (ideal para adjuntar en WhatsApp). */
export function CartelCuadradoCompartir({ datos }: { datos: DatosCartelCompartir }) {
  const altoFoto = 820;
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
          padding: "28px 40px 36px",
          background: "white",
          borderTop: "4px solid #45c0a8",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <p style={{ fontSize: 42, fontWeight: 700, margin: 0, lineHeight: 1.1 }}>{datos.titulo}</p>
          <p style={{ fontSize: 30, fontWeight: 700, margin: 0, color: "#45c0a8" }}>{datos.subtitulo}</p>
          {datos.detalle ? (
            <p style={{ fontSize: 24, margin: 0, color: "#5a6d86", lineHeight: 1.25 }}>{datos.detalle}</p>
          ) : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
          <MarcaCercalud compacta />
          <p style={{ fontSize: 22, margin: 0, color: "#1478c0", wordBreak: "break-all" }}>{datos.urlFicha}</p>
        </div>
      </div>
    </div>
  );
}

/** 1200×630: foto a ancho completo (vista previa de enlace en WhatsApp). */
export function CartelEnlaceCompartir({ datos }: { datos: DatosCartelCompartir }) {
  const anchoFoto = 520;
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
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <p style={{ fontSize: 38, fontWeight: 700, margin: 0, lineHeight: 1.12 }}>{datos.titulo}</p>
          <p style={{ fontSize: 26, fontWeight: 700, margin: 0, color: "#45c0a8" }}>{datos.subtitulo}</p>
          {datos.detalle ? (
            <p style={{ fontSize: 22, margin: 0, color: "#5a6d86", lineHeight: 1.3 }}>{datos.detalle}</p>
          ) : null}
        </div>
        <p style={{ fontSize: 18, margin: 0, color: "#1478c0", wordBreak: "break-all" }}>{datos.urlFicha}</p>
      </div>
    </div>
  );
}