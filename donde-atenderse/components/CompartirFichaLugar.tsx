"use client";

import { useMemo } from "react";
import { CompartirFichaWhatsApp } from "@/components/CompartirFichaWhatsApp";
import { urlFichaParaWhatsApp } from "@/lib/estampaCompartir";
import { mensajeCompartirLugarWhatsApp } from "@/lib/compartirLugarTexto";

type Props = {
  urlFicha: string;
  nombre: string;
  tipo: string;
  localidad: string;
  direccion?: string;
  estampaFicha: number;
};

export function CompartirFichaLugar({ urlFicha, nombre, tipo, localidad, direccion, estampaFicha }: Props) {
  const urlWhatsApp = useMemo(() => urlFichaParaWhatsApp(urlFicha, estampaFicha), [urlFicha, estampaFicha]);
  const mensaje = useMemo(
    () => mensajeCompartirLugarWhatsApp({ nombre, tipo, localidad, direccion, urlFicha: urlWhatsApp }),
    [urlWhatsApp, nombre, tipo, localidad, direccion],
  );

  return <CompartirFichaWhatsApp mensaje={mensaje} />;
}