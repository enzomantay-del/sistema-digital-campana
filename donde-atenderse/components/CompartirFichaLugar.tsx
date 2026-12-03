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
  direccion?: string;
};

export function CompartirFichaLugar({ id, urlFicha, nombre, tipo, localidad, direccion }: Props) {
  const mensaje = useMemo(
    () => mensajeCompartirLugarWhatsApp({ nombre, tipo, localidad, direccion, urlFicha }),
    [urlFicha, nombre, tipo, localidad, direccion],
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