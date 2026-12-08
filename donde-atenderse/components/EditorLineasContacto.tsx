"use client";

import type { LineaContacto } from "@/lib/contactosCampo";
import { campoDesdeLineasContacto, lineasContactoDesdeCampo } from "@/lib/contactosCampo";

function lineaVacia(): LineaContacto {
  return { etiqueta: "", numero: "" };
}

export function EditorLineasContacto({
  titulo,
  ayuda,
  valorCampo,
  onCampoChange,
  placeholderEtiqueta = "Ej.: Guardia, Central",
  placeholderNumero = "Número con código de área",
}: {
  titulo: string;
  ayuda?: string;
  valorCampo: string;
  onCampoChange: (campo: string) => void;
  placeholderEtiqueta?: string;
  placeholderNumero?: string;
}) {
  const lineas = lineasContactoDesdeCampo(valorCampo);
  const filas = lineas.length ? lineas : [lineaVacia()];

  function actualizar(nuevas: LineaContacto[]) {
    onCampoChange(campoDesdeLineasContacto(nuevas));
  }

  return (
    <fieldset className="grid gap-2">
      <legend className="font-semibold">{titulo}</legend>
      {ayuda ? <p className="text-sm text-muted">{ayuda}</p> : null}
      <div className="grid gap-2">
        {filas.map((fila, indice) => (
          <div key={indice} className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <label className="grid flex-1 gap-1 text-sm">
              <span className="text-muted">Nombre (opcional)</span>
              <input
                className="campo"
                value={fila.etiqueta}
                placeholder={placeholderEtiqueta}
                onChange={(event) => {
                  const copia = [...filas];
                  copia[indice] = { ...copia[indice], etiqueta: event.target.value };
                  actualizar(copia);
                }}
              />
            </label>
            <label className="grid flex-[1.4] gap-1 text-sm">
              <span className="text-muted">Número</span>
              <input
                className="campo"
                value={fila.numero}
                placeholder={placeholderNumero}
                inputMode="tel"
                onChange={(event) => {
                  const copia = [...filas];
                  copia[indice] = { ...copia[indice], numero: event.target.value };
                  actualizar(copia);
                }}
              />
            </label>
            <button
              type="button"
              className="boton-suave shrink-0 text-sm"
              disabled={filas.length <= 1 && !fila.numero.trim() && !fila.etiqueta.trim()}
              onClick={() => {
                if (filas.length <= 1) {
                  actualizar([lineaVacia()]);
                  return;
                }
                actualizar(filas.filter((_, i) => i !== indice));
              }}
            >
              Quitar
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="boton-suave w-fit text-sm"
        onClick={() => actualizar([...filas, lineaVacia()])}
      >
        Agregar otro
      </button>
    </fieldset>
  );
}