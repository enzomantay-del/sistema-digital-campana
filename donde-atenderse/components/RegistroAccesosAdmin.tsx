"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { guardarReferenciaAcceso } from "@/actions/adminAccesos";
import { normalizar } from "@/lib/format";

export type FilaAccesoAdmin = {
  id: string;
  name: string;
  email: string;
  role: string;
  whatsapp: string;
  contrasenaReferencia: string;
  notaAcceso: string;
  createdAt: Date;
  lugares: { name: string; locality: string; kind: string }[];
  professionalId: string | null;
  professionalName: string | null;
  /** Prearmado en servidor (solo panel admin). */
  enlaceWhatsappEntrega: string | null;
};

function etiquetaRol(rol: string) {
  if (rol === "secretaria") return "Secretaría";
  if (rol === "profesional") return "Profesional";
  return rol;
}

export function RegistroAccesosAdmin({ filas }: { filas: FilaAccesoAdmin[] }) {
  const [buscar, setBuscar] = useState("");

  const visibles = useMemo(() => {
    const q = normalizar(buscar);
    if (!q) return filas;
    return filas.filter((fila) => {
      const bloque = normalizar(
        [fila.name, fila.email, fila.whatsapp, fila.notaAcceso, ...fila.lugares.map((l) => `${l.name} ${l.locality}`)].join(
          " ",
        ),
      );
      return bloque.includes(q);
    });
  }, [buscar, filas]);

  if (filas.length === 0) {
    return (
      <p className="text-sm text-muted">
        Todavía no hay cuentas de secretaría o profesional. Cuando creés una abajo, el correo y la contraseña quedan
        guardados acá.
      </p>
    );
  }

  return (
    <div className="grid gap-2.5">
      <p className="rounded-lg border border-amber-200/90 bg-amber-50 px-2.5 py-2 text-xs text-ink sm:text-sm">
        Solo vos ves esta lista. Actualizá «Contraseña de referencia» si alguien cambió la suya.
      </p>
      {filas.length > 5 ? (
        <label className="grid gap-0.5 text-sm">
          Buscar cuenta
          <input
            className="campo"
            placeholder="Nombre, correo o lugar"
            value={buscar}
            onChange={(event) => setBuscar(event.target.value)}
          />
        </label>
      ) : null}
      <ul className="overflow-hidden rounded-lg border border-line bg-white">
        {visibles.map((fila, indice) => (
          <li key={fila.id} className={indice > 0 ? "border-t border-line" : ""}>
            <details className="group [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer list-none px-2.5 py-2 hover:bg-paper/60">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
                  <span className="font-semibold text-ink">{fila.name}</span>
                  <span className="text-xs text-muted">{etiquetaRol(fila.role)}</span>
                  {fila.contrasenaReferencia ? (
                    <span className="rounded-md bg-paper px-1.5 py-0.5 font-mono text-[0.65rem] text-ink">Ref. guardada</span>
                  ) : (
                    <span className="text-[0.65rem] font-semibold uppercase text-warn">Sin ref.</span>
                  )}
                </div>
                <p className="mt-0.5 break-all text-xs font-mono text-ink">{fila.email}</p>
                {fila.lugares.length > 0 ? (
                  <p className="mt-0.5 truncate text-xs text-muted" title={fila.lugares.map((l) => l.name).join(", ")}>
                    {fila.lugares.map((l) => l.name).join(" · ")}
                  </p>
                ) : null}
              </summary>
              <div className="border-t border-line bg-paper/30 px-2.5 py-2.5">
                <p className="mb-2 text-xs text-muted">
                  Ingreso:{" "}
                  <a href="/entrar" className="font-semibold text-link">
                    /entrar
                  </a>{" "}
                  (mismo sitio donde estás ahora)
                </p>
                {fila.whatsapp ? <p className="mb-2 text-xs text-muted">WhatsApp del usuario: {fila.whatsapp}</p> : null}
                {fila.enlaceWhatsappEntrega ? (
                  <a
                    href={fila.enlaceWhatsappEntrega}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="boton mb-3 w-fit !py-1.5 !text-xs"
                  >
                    Enviar acceso por WhatsApp
                  </a>
                ) : fila.contrasenaReferencia ? null : (
                  <p className="mb-2 text-xs text-warn">Completá la contraseña de referencia para poder enviar por WhatsApp.</p>
                )}
                {fila.professionalId ? (
                  <p className="mb-2 text-xs">
                    <Link href={`/panel/admin/profesional/${fila.professionalId}`} className="font-semibold text-link">
                      Ficha: {fila.professionalName ?? fila.name}
                    </Link>
                  </p>
                ) : null}
                <form action={guardarReferenciaAcceso} className="grid gap-2">
                  <input type="hidden" name="userId" value={fila.id} />
                  <label className="grid gap-0.5 text-sm">
                    Contraseña de referencia
                    <input
                      name="contrasenaReferencia"
                      className="campo font-mono text-sm"
                      defaultValue={fila.contrasenaReferencia}
                      placeholder="La que les pasaste al crear la cuenta"
                      autoComplete="off"
                    />
                  </label>
                  <label className="grid gap-0.5 text-sm">
                    Nota (opcional)
                    <input
                      name="notaAcceso"
                      className="campo text-sm"
                      defaultValue={fila.notaAcceso}
                      placeholder="Ej. Recepción Hospital X"
                    />
                  </label>
                  <button type="submit" className="boton-suave w-fit text-sm">
                    Guardar referencia
                  </button>
                </form>
              </div>
            </details>
          </li>
        ))}
      </ul>
      {visibles.length === 0 ? <p className="text-sm text-muted">Ninguna cuenta coincide con la búsqueda.</p> : null}
    </div>
  );
}