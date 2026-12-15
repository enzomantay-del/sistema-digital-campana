import Link from "next/link";
import { IconoCercalud, iconoLugar } from "@/components/iconos/IconoCercalud";
import { LogoLugarListado } from "@/components/MediaListado";
import { MENSAJE_WHATSAPP } from "@/lib/constants";
import { enlaceWhatsApp, etiquetaLugar } from "@/lib/format";
import type { LugarUrgenciaPublico } from "@/lib/urgencias";

export function TarjetaUrgencia({
  lugar,
  distanciaKm,
}: {
  lugar: LugarUrgenciaPublico;
  distanciaKm?: number | null;
}) {
  const kmTexto =
    distanciaKm != null && Number.isFinite(distanciaKm)
      ? distanciaKm < 1
        ? "a menos de 1 km del pueblo de referencia"
        : `a ~${Math.round(distanciaKm)} km del pueblo de referencia`
      : null;

  return (
    <article className="tarjeta grid gap-3">
      <div className="flex gap-3">
        <LogoLugarListado nombre={lugar.name} logoUrl={lugar.logoUrl} />
        <div className="min-w-0 flex-1">
          <Link href={`/lugar/${lugar.id}`} className="text-xl font-bold leading-tight text-link hover:underline">
            {lugar.name}
          </Link>
          <p className="enlace-icono mt-0.5 text-sm text-muted">
            <IconoCercalud nombre={iconoLugar(lugar.kind)} size={15} className="shrink-0 text-menta" />
            <span>
              {etiquetaLugar(lugar.kind)} · {lugar.locality}
              {lugar.example ? " · Dato de ejemplo" : ""}
            </span>
          </p>
          {kmTexto ? <p className="mt-1 text-xs font-medium text-menta">{kmTexto}</p> : null}
        </div>
      </div>
      <p className="text-sm font-semibold text-ink">
        <IconoCercalud nombre="centro-salud" size={16} className="mr-1 inline text-menta" />
        {lugar.resumenGuardia}
      </p>
      {lugar.address.trim() ? <p className="text-sm text-muted">{lugar.address.trim()}</p> : null}
      <div className="flex flex-wrap gap-3 text-sm font-semibold">
        <Link href={`/lugar/${lugar.id}`} className="enlace-icono text-link hover:underline">
          <IconoCercalud nombre="ficha" size={15} className="text-menta" />
          Ver ficha
        </Link>
        {lugar.whatsapp.trim() ? (
          <a
            className="enlace-icono text-link hover:underline"
            href={enlaceWhatsApp(lugar.whatsapp, MENSAJE_WHATSAPP)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconoCercalud nombre="mensaje" size={15} className="text-menta" />
            WhatsApp
          </a>
        ) : null}
        {lugar.telefono.trim() ? (
          <a className="enlace-icono text-link hover:underline" href={`tel:${lugar.telefono.replace(/\s/g, "")}`}>
            <IconoCercalud nombre="telefono" size={15} className="text-menta" />
            {lugar.telefono}
          </a>
        ) : null}
      </div>
    </article>
  );
}