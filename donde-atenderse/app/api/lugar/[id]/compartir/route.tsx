import { urlFichaLugar } from "@/lib/compartirLugar";
import { datosLugarPublicado } from "@/lib/fichaLugarPublica";
import { fotoCartelDesdeEntidad } from "@/lib/fotoCartelCompartir";
import { CartelCuadradoCompartir, inicialesDesdeNombre, type DatosCartelCompartir } from "@/lib/ogCartel";
import { imagenOgDesdeCartel } from "@/lib/respuestaImagenOg";

export const runtime = "nodejs";

const ANCHO = 1200;
const ALTO = 1200;

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const datos = await datosLugarPublicado(id);
  if (!datos) {
    return new Response("No encontrado", { status: 404 });
  }

  const foto = await fotoCartelDesdeEntidad("logos", id, datos.imagenAbsoluta);
  const cartel: DatosCartelCompartir = {
    titulo: datos.nombre,
    subtitulo: `${datos.tipo} · ${datos.localidad}`,
    detalle: "Horarios, profesionales y contacto en Cercalud",
    urlFicha: urlFichaLugar(datos.id),
    fotoAbsoluta: foto.src,
    mostrarFoto: foto.mostrarFoto,
    iniciales: inicialesDesdeNombre(datos.nombre),
    modoImagen: "contain",
  };

  return imagenOgDesdeCartel(<CartelCuadradoCompartir datos={cartel} />, ANCHO, ALTO);
}