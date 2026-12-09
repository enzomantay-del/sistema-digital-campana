import { mostrarDatosEjemplo, urlSitioPublico } from "@/lib/config";
import { etiquetaEspecialidades, especialidadesDesdeCampo } from "@/lib/especialidades";
import { prisma } from "@/lib/prisma";
import { profesionalVerificadoEnListado } from "@/lib/verificacion";

export type DatosCompartirProfesional = {
  id: string;
  nombre: string;
  especialidad: string;
  localidades: string[];
  /** Nombres de lugares donde atiende (para cartel de WhatsApp). */
  lugaresAtencion: string[];
  fotoAbsoluta: string | null;
  /** Para ?v= en cartel OG (invalida caché de WhatsApp al editar la ficha). */
  estampaFicha: number;
  datosVerificados: boolean;
};

export async function datosProfesionalPublicado(id: string): Promise<DatosCompartirProfesional | null> {
  const persona = await prisma.professional.findUnique({
    where: { id },
    select: {
      id: true,
      fullName: true,
      specialty: true,
      specialties: true,
      photoUrl: true,
      updatedAt: true,
      published: true,
      example: true,
      attendances: {
        where: { place: { published: true } },
        select: {
          professionalUpdatedAt: true,
          place: { select: { name: true, locality: true } },
        },
      },
    },
  });
  if (!persona || !persona.published || (!mostrarDatosEjemplo() && persona.example)) {
    return null;
  }

  const listaEsp = especialidadesDesdeCampo(persona.specialties);
  const especialidad = etiquetaEspecialidades(
    listaEsp.length ? listaEsp : especialidadesDesdeCampo(persona.specialty),
    persona.specialty,
  );
  const localidades = [...new Set(persona.attendances.map((a) => a.place.locality).filter(Boolean))];
  const lugaresAtencion: string[] = [];
  const lugaresVistos = new Set<string>();
  for (const fila of persona.attendances) {
    const nombre = fila.place.name?.trim();
    if (!nombre || lugaresVistos.has(nombre)) continue;
    lugaresVistos.add(nombre);
    const loc = fila.place.locality?.trim();
    lugaresAtencion.push(loc && loc !== nombre ? `${nombre} · ${loc}` : nombre);
  }

  const base = urlSitioPublico();
  let fotoAbsoluta: string | null = null;
  const foto = persona.photoUrl?.trim();
  if (foto) {
    fotoAbsoluta = foto.startsWith("http") ? foto : `${base}${foto.startsWith("/") ? foto : `/${foto}`}`;
  } else {
    fotoAbsoluta = `${base}/api/imagen/profesionales/${persona.id}`;
  }

  return {
    id: persona.id,
    nombre: persona.fullName.trim(),
    especialidad,
    localidades,
    lugaresAtencion,
    fotoAbsoluta,
    estampaFicha: persona.updatedAt.getTime(),
    datosVerificados: profesionalVerificadoEnListado({
      updatedAt: persona.updatedAt,
      attendances: persona.attendances,
    }),
  };
}

export function detalleCartelProfesional(datos: Pick<DatosCompartirProfesional, "lugaresAtencion" | "localidades">) {
  if (datos.lugaresAtencion.length > 0) {
    return `Atiende en ${datos.lugaresAtencion.slice(0, 5).join(" · ")}`;
  }
  if (datos.localidades.length > 0) {
    return `Atiende en ${datos.localidades.slice(0, 4).join(" · ")}`;
  }
  return "Consultá dónde atiende en Cercalud";
}