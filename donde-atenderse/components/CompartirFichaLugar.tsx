"use client";

import { useMemo } from "react";
import { CompartirFichaWhatsApp } from "@/components/CompartirFichaWhatsApp";
import { mensajeCompartirLugarWhatsApp } from "@/lib/compartirLugarTexto";

type Props = {
  id: string;
  urlFicha: string;
  nombre: string;
  tipo: string;
  localidad: string;
};

export function CompartirFichaLugar({ id, urlFicha, nombre, tipo, localidad }: Props) {
  const mensaje = useMemo(
    () => mensajeCompartirLugarWhatsApp({ nombre, tipo, localidad, urlFicha }),
    [urlFicha, nombre, tipo, localidad],
  );

  return (
    <CompartirFichaWhatsApp
      urlImagen={`/api/lugar/${id}/compartir`}
      nombreArchivo={`cercalud-lugar-${id}.png`}
      titulo={nombre}
      mensaje={mensaje}
      urlFicha={urlFicha}
    />
  );
}