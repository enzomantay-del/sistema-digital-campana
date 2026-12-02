import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { mostrarDatosEjemplo } from "@/lib/config";
import { urlImagenCompartirProfesional, urlFichaProfesional } from "@/lib/compartirProfesional";
import { datosProfesionalPublicado } from "@/lib/fichaProfesionalPublica";
import { asistenciasEnLugaresPublicados } from "@/lib/publico";
import { FichaProfesional } from "@/components/FichaProfesional";
import { LayoutFichaPublica } from "@/components/LayoutFichaPublica";
import { filaHorario } from "@/lib/map";
import { prisma } from "@/lib/prisma";
import { armarVistaProfesional } from "@/lib/view";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const datos = await datosProfesionalPublicado(id);
  if (!datos) {
    return { title: "Profesional | Cercalud" };
  }
  const titulo = `${datos.nombre} · ${datos.especialidad} | Cercalud`;
  const descripcion =
    datos.localidades.length > 0
      ? `Ficha de ${datos.nombre}, ${datos.especialidad}. Atiende en ${datos.localidades.join(", ")}. Horarios y contacto en Cercalud.`
      : `Ficha de ${datos.nombre}, ${datos.especialidad}. Horarios y contacto en Cercalud.`;
  return {
    title: titulo,
    description: descripcion,
    openGraph: {
      title: titulo,
      description: descripcion,
      type: "profile",
      url: urlFichaProfesional(id),
      images: [{ url: urlImagenCompartirProfesional(id), width: 1080, height: 1920, alt: titulo }],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: descripcion,
      images: [urlImagenCompartirProfesional(id)],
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
    filas: asistenciasEnLugaresPublicados(persona.attendances).map(filaHorario),
  });
  return (
    <LayoutFichaPublica>
      <FichaProfesional
        vista={vista}
        ejemplo={persona.example}
        compartir={{ id, urlFicha: urlFichaProfesional(id) }}
      />
    </LayoutFichaPublica>
  );
}
