import { urlFichaProfesional } from "@/lib/compartirProfesional";
import { datosProfesionalPublicado, detalleCartelProfesional } from "@/lib/fichaProfesionalPublica";
import { fotoCartelDesdeEntidad } from "@/lib/fotoCartelCompartir";
import { CartelCuadradoCompartir, inicialesDesdeNombre, type DatosCartelCompartir } from "@/lib/ogCartel";
import { imagenCartelConRespaldo } from "@/lib/respuestaImagenOg";

export const runtime = "nodejs";

const ANCHO = 1200;
const ALTO = 1200;

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const datos = await datosProfesionalPublicado(id);
  if (!datos) {
    return new Response("No encontrado", { status: 404 });
  }

  const foto = await fotoCartelDesdeEntidad("profesionales", id, datos.fotoAbsoluta);
  const cartel: DatosCartelCompartir = {
    titulo: datos.nombre,
    subtitulo: datos.especialidad,
    detalle: detalleCartelProfesional(datos),
    urlFicha: urlFichaProfesional(datos.id),
    fotoAbsoluta: foto.src,
    mostrarFoto: foto.mostrarFoto,
    iniciales: inicialesDesdeNombre(datos.nombre),
    modoImagen: "cover",
    datosVerificados: datos.datosVerificados,
  };

  return imagenCartelConRespaldo((d) => <CartelCuadradoCompartir datos={d} />, cartel, ANCHO, ALTO);
}