"use client";

import { useMemo } from "react";
import { CompartirFichaWhatsApp } from "@/components/CompartirFichaWhatsApp";
import { mensajeCompartirWhatsApp } from "@/lib/compartirProfesionalTexto";

type Props = {
  id: string;
  urlFicha: string;
  nombre: string;
  especialidad: string;
  localidades: string[];
};

export function CompartirFichaProfesional({ id, urlFicha, nombre, especialidad, localidades }: Props) {
  const mensaje = useMemo(
    () =>
      mensajeCompartirWhatsApp({
        nombre,
        especialidad,
        localidades,
        urlFicha,
      }),
    [urlFicha, nombre, especialidad, localidades],
  );

  return (
    <CompartirFichaWhatsApp
      urlImagen={`/api/profesional/${id}/compartir`}
      nombreArchivo={`cercalud-profesional-${id}.png`}
      titulo={nombre}
      mensaje={mensaje}
      urlFicha={urlFicha}
    />
  );
}