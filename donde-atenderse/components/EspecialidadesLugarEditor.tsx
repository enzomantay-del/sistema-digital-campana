"use client";

import { useState } from "react";
import { guardarEspecialidadesLugar } from "@/actions/lugarEspecialidades";
import { bloquesEspecialidadesLugarEditor, canonicaEspecialidad } from "@/lib/especialidades";

export function EspecialidadesLugarEditor({
  placeId,
  iniciales,
}: {
  placeId: string;
  iniciales: string[];
}) {
  const [seleccion, setSeleccion] = useState(iniciales);
  const [estado, setEstado] = useState("");
  const [guardando, setGuardando] = useState(false);

  async function guardar() {
    setGuardando(true);
    setEstado("Guardando…");
    const resultado = await guardarEspecialidadesLugar(placeId, seleccion);
    setGuardando(false);
    setEstado(resultado.ok ? "Guardado." : resultado.error);
  }

  return (
    <section className="tarjeta grid gap-3">
      <h2 className="text-xl font-semibold">Especialidades que ofrece el lugar</h2>
      <p className="text-sm text-muted">
        Mismas especialidades que en el editor del lugar (admin) y las fichas de profesional. En la ficha pública se
        resume en pocas líneas; el detalle está en «Ver especialidades y profesionales». Guardia, internación y estudios
        del edificio se marcan en Servicios del lugar (admin).
      </p>
      <div className="grid gap-3">
        {bloquesEspecialidadesLugarEditor().map((bloque) => (
          <details key={bloque.titulo} className="rounded-2xl border border-line bg-white/80 px-3 py-2 sm:px-4" open>
            <summary className="cursor-pointer py-2 text-sm font-semibold text-ink">{bloque.titulo}</summary>
            <div className="flex flex-wrap gap-2 pb-3">
              {bloque.items.map((item) => {
                const clave = canonicaEspecialidad(item);
                const activa = seleccion.some((esp) => canonicaEspecialidad(esp) === clave);
                return (
                  <label key={item} className={activa ? "pastilla pastilla-activa" : "pastilla"}>
                    <input
                      className="sr-only"
                      type="checkbox"
                      checked={activa}
                      onChange={(event) => {
                        const resto = seleccion.filter((esp) => canonicaEspecialidad(esp) !== clave);
                        setSeleccion(event.target.checked ? [...resto, item] : resto);
                      }}
                    />
                    {item}
                  </label>
                );
              })}
            </div>
          </details>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="boton-suave" disabled={guardando} onClick={() => void guardar()}>
          {guardando ? "Guardando…" : "Guardar especialidades del lugar"}
        </button>
        {estado ? <p className="text-sm text-muted">{estado}</p> : null}
      </div>
    </section>
  );
}