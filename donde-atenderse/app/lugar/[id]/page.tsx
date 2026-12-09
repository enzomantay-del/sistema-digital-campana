import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { mostrarDatosEjemplo } from "@/lib/config";
import { urlFichaLugar, urlVistaPreviaLugar } from "@/lib/compartirLugar";
import { datosLugarPublicado, detalleCartelLugar } from "@/lib/fichaLugarPublica";
import { FichaLugar } from "@/components/FichaLugar";
import { LayoutFichaPublica } from "@/components/LayoutFichaPublica";
import { filaHorario } from "@/lib/map";
import { equipoPublicadoEnLugar } from "@/lib/lugarEquipo";
import { obrasModoEfectivo } from "@/lib/placeObras";
import { prisma } from "@/lib/prisma";
import { vinculosPresenciaPublicos } from "@/lib/placePresence";
import { armarVistaLugar } from "@/lib/view";

export const revalidate = 30;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const datos = await datosLugarPublicado(id);
  if (!datos) {
    return { title: "Lugar | Cercalud" };
  }
  const titulo = `${datos.nombre} · ${datos.localidad} | Cercalud`;
  const descripcion = `Ficha de ${datos.nombre} (${datos.tipo}). ${detalleCartelLugar(datos)}.`;
  return {
    title: titulo,
    description: descripcion,
    openGraph: {
      title: titulo,
      description: descripcion,
      type: "website",
      url: urlFichaLugar(id),
      images: [
        {
          url: urlVistaPreviaLugar(id, datos.estampaFicha),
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
      images: [urlVistaPreviaLugar(id, datos.estampaFicha)],
    },
  };
}

export default async function PaginaLugar({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lugar = await prisma.place.findUnique({
    where: { id },
    include: {
      obras: { include: { obra: true } },
      studies: { orderBy: { name: "asc" } },
      attendances: {
        include: { place: true, professional: true, obras: { include: { obra: true } } },
      },
    },
  });
  if (!lugar || !lugar.published || lugar.kind === "farmacia" || (!mostrarDatosEjemplo() && lugar.example)) notFound();
  const [equipo, presencias] = await Promise.all([
    equipoPublicadoEnLugar(id),
    vinculosPresenciaPublicos(id, lugar.kind),
  ]);
  const vista = armarVistaLugar({
    placeId: lugar.id,
    name: lugar.name,
    kind: lugar.kind,
    locality: lugar.locality,
    address: lugar.address,
    logoUrl: lugar.logoUrl,
    whatsapp: lugar.whatsapp,
    phone: lugar.phone,
    scheduleNote: lugar.scheduleNote,
    obrasMode: obrasModoEfectivo(lugar.kind, lugar.obrasMode),
    obras: lugar.obras.map((item) => item.obra.name),
    cantidadProfesionales: equipo.cantidad,
    especialidades: equipo.especialidades,
    specialtiesPlace: lugar.specialties,
    updatedAt: lugar.updatedAt,
    updatedByRole: lugar.updatedByRole,
    updatedByContext: lugar.updatedByContext,
    services: lugar.services,
    studies: lugar.studies,
    sedesDondeAtiende: presencias.sedesDondeAtiende,
    serviciosEnCentro: presencias.serviciosEnCentro,
    filas: lugar.attendances
      .filter((item) => item.professional.published)
      .map((item) => filaHorario({ ...item, professional: item.professional })),
  });
  return (
    <LayoutFichaPublica>
      <FichaLugar
        vista={vista}
        ejemplo={lugar.example}
        compartir={{ id, urlFicha: urlFichaLugar(id), estampaFicha: lugar.updatedAt.getTime() }}
      />
    </LayoutFichaPublica>
  );
}