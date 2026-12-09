import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { mostrarDatosEjemplo } from "@/lib/config";
import { urlFichaProfesional, urlVistaPreviaProfesional } from "@/lib/compartirProfesional";
import { datosProfesionalPublicado, detalleCartelProfesional } from "@/lib/fichaProfesionalPublica";
import { asistenciasEnLugaresPublicados } from "@/lib/publico";
import { FichaProfesional } from "@/components/FichaProfesional";
import { LayoutFichaPublica } from "@/components/LayoutFichaPublica";
import { filaHorario } from "@/lib/map";
import { prisma } from "@/lib/prisma";
import { armarVistaProfesional } from "@/lib/view";

/** Ficha pública: como mucho 30 s en caché (cambios visibles rápido tras guardar o deploy). */
export const revalidate = 30;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const datos = await datosProfesionalPublicado(id);
  if (!datos) {
    return { title: "Profesional | Cercalud" };
  }
  const titulo = `${datos.nombre} · ${datos.especialidad} | Cercalud`;
  const descripcion = `Ficha de ${datos.nombre}, ${datos.especialidad}. ${detalleCartelProfesional(datos)}.`;
  return {
    title: titulo,
    description: descripcion,
    openGraph: {
      title: titulo,
      description: descripcion,
      type: "website",
      url: urlFichaProfesional(id),
      images: [
        {
          url: urlVistaPreviaProfesional(id, datos.estampaFicha),
          width: 1200,
          height: 630,
          alt: titulo,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: [urlVistaPreviaProfesional(id, datos.estampaFicha)],
    },
  };
}

export default async function PaginaProfesional({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const persona = await prisma.professional.findUnique({
    where: { id },
    include: {
      obras: { include: { obra: true } },
      attendances: { include: { place: true, obras: { include: { obra: true } } } },
    },
  });
  if (!persona || !persona.published || (!mostrarDatosEjemplo() && persona.example)) notFound();
  const vista = armarVistaProfesional({
    fullName: persona.fullName,
    specialty: persona.specialty,
    specialties: persona.specialties,
    subspecialties: persona.subspecialties,
    area: persona.area,
    license: persona.license,
    photoUrl: persona.photoUrl,
    price: persona.price,
    priceUpdatedAt: persona.priceUpdatedAt,
    whatsapp: persona.whatsapp,
    phone: persona.phone,
    agendaWhatsapp: persona.agendaWhatsapp,
    agendaPhone: persona.agendaPhone,
    obras: persona.obras.map((item) => item.obra.name),
    updatedAt: persona.updatedAt,
    updatedByRole: persona.updatedByRole,
    updatedByContext: persona.updatedByContext,
    filas: asistenciasEnLugaresPublicados(persona.attendances).map(filaHorario),
  });
  return (
    <LayoutFichaPublica>
      <FichaProfesional
        vista={vista}
        ejemplo={persona.example}
        compartir={{ id, urlFicha: urlFichaProfesional(id), estampaFicha: persona.updatedAt.getTime() }}
      />
    </LayoutFichaPublica>
  );
}
