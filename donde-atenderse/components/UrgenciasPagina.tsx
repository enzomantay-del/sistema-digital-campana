"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { TarjetaUrgencia } from "@/components/TarjetaUrgencia";
import { LOCALIDADES } from "@/lib/constants";
import { distanciaALocalidad, PUEBLOS, puebloMasCercano } from "@/lib/geo";
import type { LugarUrgenciaPublico } from "@/lib/urgencias";

type ModoUbicacion = "pidiendo" | "gps" | "manual";

function coordsDesdeLocalidad(localidad: string): { lat: number; lng: number } | null {
  const pueblo = PUEBLOS.find((item) => item.nombre === localidad);
  if (!pueblo) return null;
  return { lat: pueblo.lat, lng: pueblo.lng };
}

export function UrgenciasPagina({ lugares }: { lugares: LugarUrgenciaPublico[] }) {
  const idLocalidad = useId();
  const [modo, setModo] = useState<ModoUbicacion>("pidiendo");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [puebloCercano, setPuebloCercano] = useState<string>("");
  const [localidadManual, setLocalidadManual] = useState<(typeof LOCALIDADES)[number] | "">("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setModo("manual");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        const lat = posicion.coords.latitude;
        const lng = posicion.coords.longitude;
        const cerca = puebloMasCercano(lat, lng);
        if (!cerca || cerca.km > 120) {
          setModo("manual");
          return;
        }
        setCoords({ lat, lng });
        setPuebloCercano(cerca.nombre);
        setModo("gps");
      },
      () => setModo("manual"),
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 },
    );
  }, []);

  const refCoords = useMemo(() => {
    if (modo === "gps" && coords) return coords;
    if (modo === "manual" && localidadManual) return coordsDesdeLocalidad(localidadManual);
    return null;
  }, [coords, localidadManual, modo]);

  const ordenados = useMemo(() => {
    if (!refCoords) return [...lugares].sort((a, b) => a.locality.localeCompare(b.locality, "es"));
    return [...lugares].sort(
      (a, b) =>
        distanciaALocalidad(a.locality, refCoords.lat, refCoords.lng) -
        distanciaALocalidad(b.locality, refCoords.lat, refCoords.lng),
    );
  }, [lugares, refCoords]);

  return (
    <div className="grid gap-6">
      {modo === "pidiendo" ? (
        <p className="text-muted" role="status">
          <IconoCercalud nombre="ubicacion" size={18} className="mr-1 inline text-menta" />
          Buscando tu ubicación para ordenar las guardias más cercanas…
        </p>
      ) : modo === "gps" && puebloCercano ? (
        <p className="rounded-2xl border border-line bg-white/90 px-4 py-3 text-base text-ink">
          <span className="font-semibold text-link">Según tu ubicación:</span> primero guardias cerca de{" "}
          {puebloCercano}. La distancia es aproximada (centro del pueblo).
        </p>
      ) : (
        <div className="grid gap-2">
          <label className="text-base font-semibold" htmlFor={idLocalidad}>
            Tu localidad
          </label>
          <p className="text-sm text-muted">
            Si no compartís la ubicación, elegí tu pueblo para ver primero las guardias más cercanas.
          </p>
          <select
            id={idLocalidad}
            className="campo"
            value={localidadManual}
            onChange={(evento) => {
              setLocalidadManual(evento.target.value as (typeof LOCALIDADES)[number] | "");
              setModo("manual");
            }}
          >
            <option value="">Elegí una localidad</option>
            {LOCALIDADES.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      )}

      <p className="rounded-2xl border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-sm text-ink">
        Ante una emergencia grave o riesgo de vida, llamá al <strong>107</strong> (SAME) o acudí a la guardia más cercana.
        Cercalud no coordina urgencias.
      </p>

      {ordenados.length === 0 ? (
        <p className="text-muted">Todavía no hay lugares con guardia publicados en el directorio.</p>
      ) : (
        <ol className="grid gap-4">
          {ordenados.map((lugar) => (
            <li key={lugar.id}>
              <TarjetaUrgencia
                lugar={lugar}
                distanciaKm={
                  refCoords
                    ? distanciaALocalidad(lugar.locality, refCoords.lat, refCoords.lng)
                    : null
                }
              />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}