"use client";

import { useMemo } from "react";
import { CompartirFichaWhatsApp } from "@/components/CompartirFichaWhatsApp";
import { rutaImagenCompartirProfesional } from "@/lib/rutasCompartir";
import { mensajeCompartirWhatsApp } from "@/lib/compartirProfesionalTexto";

type Props = {
  id: string;
  urlFicha: string;
  nombre: string;
  especialidad: string;
  localidades: string[];
  lugaresAtencion?: string[];
  estampaFicha: number;
};

export function CompartirFichaProfesional({
  id,
  urlFicha,
  nombre,
  especialidad,
  localidades,
  lugaresAtencion = [],
  estampaFicha,
}: Props) {
  const mensaje = useMemo(
    () =>
      mensajeCompartirWhatsApp({
        nombre,
        especialidad,
        lugaresAtencion,
        localidades,
        urlFicha,
      }),
    [urlFicha, nombre, especialidad, localidades, lugaresAtencion],
  );

  return (
    <CompartirFichaWhatsApp
      urlImagen={rutaImagenCompartirProfesional(id, estampaFicha)}
      nombreArchivo={`cercalud-profesional-${id}.png`}
      titulo={nombre}
      mensaje={mensaje}
      urlFicha={urlFicha}
    />
  );
}