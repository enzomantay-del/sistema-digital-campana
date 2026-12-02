import { ImageResponse } from "next/og";
import { datosProfesionalPublicado } from "@/lib/fichaProfesionalPublica";
import { urlFichaProfesional } from "@/lib/compartirProfesional";

export const runtime = "nodejs";

const ANCHO = 1080;
const ALTO = 1920;

async function fuentesNunito() {
  const [regular, bold] = await Promise.all([
    fetch(new URL("https://fonts.gstatic.com/s/nunito/v26/XRXI3I6Li01BKofiOc5wtlZ2di8HDLshdTQ3j6zbX9jig.woff")).then(
      (res) => res.arrayBuffer(),
    ),
    fetch(new URL("https://fonts.gstatic.com/s/nunito/v26/XRXV3I6Li01BKofjMeYGYXdlVA.woff")).then((res) => res.arrayBuffer()),
  ]);
  return [
    { name: "Nunito", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Nunito", data: bold, weight: 700 as const, style: "normal" as const },
  ];
}

function iniciales(nombre: string) {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "?";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0] ?? ""}${partes[partes.length - 1][0] ?? ""}`.toUpperCase();
}

async function fotoValida(url: string | null) {
  if (!url) return false;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const tipo = res.headers.get("content-type") ?? "";
    return res.ok && tipo.startsWith("image/");
  } catch {
    return false;
  }
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const datos = await datosProfesionalPublicado(id);
  if (!datos) {
    return new Response("No encontrado", { status: 404 });
  }

  const urlFicha = urlFichaProfesional(datos.id);
  const mostrarFoto = await fotoValida(datos.fotoAbsoluta);
  const sedes =
    datos.localidades.length > 0
      ? datos.localidades.slice(0, 4).join(" · ")
      : "Consultá horarios y sedes en el enlace";

  const fonts = await fuentesNunito();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(165deg, #f4f9fc 0%, #ffffff 42%, #e8f6f3 100%)",
          fontFamily: "Nunito",
          color: "#12275c",
          padding: "72px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#1786cc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            C
          </div>
          <p style={{ fontSize: 36, fontWeight: 700, margin: 0, color: "#1786cc" }}>Cercalud</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 80, gap: 32 }}>
          {mostrarFoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={datos.fotoAbsoluta!}
              width={320}
              height={320}
              style={{
                borderRadius: "50%",
                objectFit: "cover",
                border: "6px solid #45c0a8",
              }}
              alt=""
            />
          ) : (
            <div
              style={{
                width: 320,
                height: 320,
                borderRadius: "50%",
                background: "#d4e3f0",
                border: "6px solid #45c0a8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 96,
                fontWeight: 700,
                color: "#1786cc",
              }}
            >
              {iniciales(datos.nombre)}
            </div>
          )}

          <p
            style={{
              fontSize: 56,
              fontWeight: 700,
              textAlign: "center",
              margin: 0,
              lineHeight: 1.15,
              maxWidth: 920,
            }}
          >
            {datos.nombre}
          </p>
          <p style={{ fontSize: 36, fontWeight: 700, color: "#45c0a8", margin: 0, textAlign: "center" }}>
            {datos.especialidad}
          </p>
          <p style={{ fontSize: 30, color: "#5a6d86", margin: 0, textAlign: "center", maxWidth: 900 }}>{sedes}</p>
        </div>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            background: "white",
            border: "3px solid #d4e3f0",
            borderRadius: 28,
            padding: "32px 36px",
          }}
        >
          <p style={{ fontSize: 26, margin: 0, color: "#5a6d86" }}>Ficha verificada en Cercalud</p>
          <p style={{ fontSize: 24, margin: 0, color: "#1478c0", wordBreak: "break-all" }}>{urlFicha}</p>
        </div>
      </div>
    ),
    {
      width: ANCHO,
      height: ALTO,
      fonts,
    },
  );
}