"use client";

import { useMemo } from "react";
import { CompartirFichaWhatsApp } from "@/components/CompartirFichaWhatsApp";
import { rutaImagenCompartirLugar } from "@/lib/rutasCompartir";
import { mensajeCompartirLugarWhatsApp } from "@/lib/compartirLugarTexto";

type Props = {
  id: string;
  urlFicha: string;
  nombre: string;
  tipo: string;
  localidad: string;
  direccion?: string;
  estampaFicha: number;
};

export function CompartirFichaLugar({ id, urlFicha, nombre, tipo, localidad, direccion, estampaFicha }: Props) {
  const mensaje = useMemo(
    () => mensajeCompartirLugarWhatsApp({ nombre, tipo, localidad, direccion, urlFicha }),
    [urlFicha, nombre, tipo, localidad, direccion],
  );

  return (
    <CompartirFichaWhatsApp
      urlImagen={rutaImagenCompartirLugar(id, estampaFicha)}
      nombreArchivo={`cercalud-lugar-${id}.png`}
      titulo={nombre}
      mensaje={mensaje}
      urlFicha={urlFicha}
    />
  );
}