"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { LineaContacto } from "@/lib/contactosCampo";
import { campoDesdeLineasContacto, lineasContactoDesdeCampo, normalizarCampoContacto } from "@/lib/contactosCampo";

type FilaEditor = LineaContacto & { key: string };

function nuevaFila(key: string): FilaEditor {
  return { etiqueta: "", numero: "", key };
}

function filasDesdeValorCampo(valorCampo: string, prefijoKey: string): FilaEditor[] {
  const lineas = lineasContactoDesdeCampo(valorCampo);
  if (!lineas.length) return [nuevaFila(`${prefijoKey}-0`)];
  return lineas.map((linea, indice) => ({ ...linea, key: `${prefijoKey}-${indice}` }));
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
  const idBase = useId();
  const seq = useRef(0);
  const [filas, setFilas] = useState<FilaEditor[]>(() => filasDesdeValorCampo(valorCampo, idBase));
  const filasRef = useRef(filas);
  filasRef.current = filas;

  useEffect(() => {
    const guardado = normalizarCampoContacto(valorCampo);
    const actual = normalizarCampoContacto(campoDesdeLineasContacto(filasRef.current));
    if (guardado !== actual) {
      setFilas(filasDesdeValorCampo(valorCampo, idBase));
    }
  }, [valorCampo, idBase]);

  function propagar(nuevas: FilaEditor[]) {
    setFilas(nuevas);
    onCampoChange(campoDesdeLineasContacto(nuevas));
  }

  function agregarFila() {
    seq.current += 1;
    setFilas((actual) => [...actual, nuevaFila(`${idBase}-n${seq.current}`)]);
  }

  return (
    <fieldset className="grid gap-2">
      <legend className="font-semibold">{titulo}</legend>
      {ayuda ? <p className="text-sm text-muted">{ayuda}</p> : null}
      <div className="grid gap-2">
        {filas.map((fila, indice) => (
          <div key={fila.key} className="flex flex-col gap-2 sm:flex-row sm:items-end">
            <label className="grid flex-1 gap-1 text-sm">
              <span className="text-muted">Nombre (opcional)</span>
              <input
                className="campo"
                value={fila.etiqueta}
                placeholder={placeholderEtiqueta}
                onChange={(event) => {
                  const copia = filas.map((item, i) =>
                    i === indice ? { ...item, etiqueta: event.target.value } : item,
                  );
                  propagar(copia);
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
                  const copia = filas.map((item, i) =>
                    i === indice ? { ...item, numero: event.target.value } : item,
                  );
                  propagar(copia);
                }}
              />
            </label>
            <button
              type="button"
              className="boton-suave shrink-0 text-sm"
              disabled={filas.length <= 1 && !fila.numero.trim() && !fila.etiqueta.trim()}
              onClick={() => {
                if (filas.length <= 1) {
                  propagar([nuevaFila(fila.key)]);
                  return;
                }
                propagar(filas.filter((_, i) => i !== indice));
              }}
            >
              Quitar
            </button>
          </div>
        ))}
      </div>
      <button type="button" className="boton-suave w-fit text-sm" onClick={agregarFila}>
        Agregar otro
      </button>
    </fieldset>
  );
}