import { mostrarDatosEjemplo } from "@/lib/config";
import { etiquetaEspecialidades, especialidadesDesdeCampo } from "@/lib/especialidades";
import { prisma } from "@/lib/prisma";
import { urlSitioPublico } from "@/lib/config";

export type DatosCompartirProfesional = {
  id: string;
  nombre: string;
  especialidad: string;
  localidades: string[];
  fotoAbsoluta: string | null;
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
      published: true,
      example: true,
      attendances: {
        where: { place: { published: true } },
        select: { place: { select: { locality: true } } },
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
    fotoAbsoluta,
  };
}