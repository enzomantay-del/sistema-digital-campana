import { leerImagenEntidad, type CarpetaImagen } from "@/lib/almacenamientoImagen";
import { remotaEsImagen } from "@/lib/ogCartel";

/** Lee la imagen desde disco/S3 para el cartel OG (evita self-fetch en serverless). */
export async function fotoCartelDesdeEntidad(
  carpeta: CarpetaImagen,
  entidadId: string,
  urlRemota: string | null,
): Promise<{ src: string | null; mostrarFoto: boolean }> {
  const bytes = await leerImagenEntidad(carpeta, entidadId);
  if (bytes) {
    const src = `data:${bytes.tipoMime};base64,${bytes.contenido.toString("base64")}`;
    return { src, mostrarFoto: true };
  }
  if (urlRemota?.includes(`/api/imagen/${carpeta}/${entidadId}`)) {
    return { src: null, mostrarFoto: false };
  }
  const remotaOk = urlRemota ? await remotaEsImagen(urlRemota) : false;
  return { src: remotaOk ? urlRemota : null, mostrarFoto: remotaOk };
}