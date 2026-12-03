import { urlFichaProfesional } from "@/lib/compartirProfesional";
import { datosProfesionalPublicado } from "@/lib/fichaProfesionalPublica";
import { fotoCartelDesdeEntidad } from "@/lib/fotoCartelCompartir";
import { CartelCuadradoCompartir, inicialesDesdeNombre, type DatosCartelCompartir } from "@/lib/ogCartel";
import { imagenOgDesdeCartel } from "@/lib/respuestaImagenOg";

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
    detalle:
      datos.localidades.length > 0
        ? datos.localidades.slice(0, 4).join(" · ")
        : "Horarios y contacto en Cercalud",
    urlFicha: urlFichaProfesional(datos.id),
    fotoAbsoluta: foto.src,
    mostrarFoto: foto.mostrarFoto,
    iniciales: inicialesDesdeNombre(datos.nombre),
    modoImagen: "cover",
  };

  return imagenOgDesdeCartel(<CartelCuadradoCompartir datos={cartel} />, ANCHO, ALTO);
}