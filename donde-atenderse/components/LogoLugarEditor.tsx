"use client";

import { useEffect, useRef, useState } from "react";

export function LogoLugarEditor({
  placeId,
  logoUrl,
  onChange,
}: {
  placeId: string;
  logoUrl: string;
  onChange: (logoUrl: string) => void;
}) {
  const entrada = useRef<HTMLInputElement>(null);
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const [vistaLocal, setVistaLocal] = useState<string | null>(null);

  function revocarVistaLocal() {
    setVistaLocal((actual) => {
      if (actual) URL.revokeObjectURL(actual);
      return null;
    });
  }

  useEffect(() => () => revocarVistaLocal(), []);

  async function elegirArchivo(event: React.ChangeEvent<HTMLInputElement>) {
    const archivo = event.target.files?.[0];
    if (!archivo) return;
    revocarVistaLocal();
    setVistaLocal(URL.createObjectURL(archivo));
    setCargando(true);
    setMensaje("Subiendo…");
    try {
      const datos = new FormData();
      datos.set("logo", archivo);
      const respuesta = await fetch(`/api/lugar/${placeId}/logo`, {
        method: "POST",
        body: datos,
        credentials: "same-origin",
        cache: "no-store",
      });
      const resultado = (await respuesta.json()) as { ok: boolean; logoUrl?: string; error?: string };
      if (!resultado.ok || !resultado.logoUrl) {
        revocarVistaLocal();
        setMensaje(resultado.error ?? "No se pudo subir el logo.");
        return;
      }
      revocarVistaLocal();
      onChange(resultado.logoUrl);
      setMensaje("Logo guardado.");
    } catch {
      revocarVistaLocal();
      setMensaje("No se pudo subir el logo. Recargá la página e intentá de nuevo.");
    } finally {
      setCargando(false);
      if (entrada.current) entrada.current.value = "";
    }
  }

  async function quitar() {
    setCargando(true);
    setMensaje("Quitando…");
    revocarVistaLocal();
    try {
      const respuesta = await fetch(`/api/lugar/${placeId}/logo`, {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      const resultado = (await respuesta.json()) as { ok: boolean; error?: string };
      if (!resultado.ok) {
        setMensaje(resultado.error ?? "No se pudo quitar el logo.");
        return;
      }
      onChange("");
      setMensaje("Logo quitado.");
    } catch {
      setMensaje("No se pudo quitar el logo.");
    } finally {
      setCargando(false);
      if (entrada.current) entrada.current.value = "";
    }
  }

  const hayLogo = Boolean(vistaLocal || logoUrl.trim());
  const srcMostrar = vistaLocal ?? logoUrl;

  return (
    <fieldset className="grid gap-3">
      <legend className="font-semibold">Logo del lugar</legend>
      <p className="text-sm text-muted">Aparece en la ficha pública. JPG, JFIF, PNG, WebP o GIF, hasta 2 MB.</p>
      <div className="flex flex-wrap items-center gap-4">
        {hayLogo ? (
          <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-line bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={vistaLocal ?? logoUrl}
              src={srcMostrar}
              alt="Logo del lugar"
              className="h-full w-full object-contain p-1"
              decoding="async"
            />
          </div>
        ) : (
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-dashed border-line bg-[#f8fafc] text-xs text-muted">
            Sin logo
          </div>
        )}
        <div className="grid gap-2">
          <input
            ref={entrada}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,.jfif,.jpe"
            className="text-sm"
            disabled={cargando}
            onClick={() => {
              if (entrada.current) entrada.current.value = "";
            }}
            onChange={(event) => void elegirArchivo(event)}
          />
          {hayLogo ? (
            <button type="button" className="w-fit text-sm font-semibold text-accent" disabled={cargando} onClick={() => void quitar()}>
              Quitar logo
            </button>
          ) : null}
        </div>
      </div>
      {mensaje ? <p className="text-sm text-muted">{mensaje}</p> : null}
    </fieldset>
  );
}