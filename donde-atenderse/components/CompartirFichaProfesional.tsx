"use client";

import { useMemo } from "react";
import { CompartirFichaWhatsApp } from "@/components/CompartirFichaWhatsApp";
import { urlFichaParaWhatsApp } from "@/lib/estampaCompartir";
import { mensajeCompartirWhatsApp } from "@/lib/compartirProfesionalTexto";

type Props = {
  urlFicha: string;
  nombre: string;
  especialidad: string;
  localidades: string[];
  lugaresAtencion?: string[];
  estampaFicha: number;
};

export function CompartirFichaProfesional({
  urlFicha,
  nombre,
  especialidad,
  localidades,
  lugaresAtencion = [],
  estampaFicha,
}: Props) {
  const urlWhatsApp = useMemo(() => urlFichaParaWhatsApp(urlFicha, estampaFicha), [urlFicha, estampaFicha]);
  const mensaje = useMemo(
    () =>
      mensajeCompartirWhatsApp({
        nombre,
        especialidad,
        lugaresAtencion,
        localidades,
        urlFicha: urlWhatsApp,
      }),
    [urlWhatsApp, nombre, especialidad, localidades, lugaresAtencion],
  );

  return <CompartirFichaWhatsApp mensaje={mensaje} />;
}