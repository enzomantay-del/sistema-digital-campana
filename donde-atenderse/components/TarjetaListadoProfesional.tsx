import Link from "next/link";
import { IconoCercalud, iconoArea } from "@/components/iconos/IconoCercalud";
import { AvatarProfesionalListado } from "@/components/MediaListado";
import { InsigniaVerificacion } from "@/components/InsigniaVerificacion";
import type { VistaProfesional } from "@/lib/view";

export function TarjetaListadoProfesional({
  id,
  vista,
  ejemplo = false,
}: {
  id: string;
  vista: VistaProfesional;
  ejemplo?: boolean;
}) {
  return (
    <Link href={`/profesional/${id}`} className="tarjeta block transition hover:border-link">
      <div className="flex gap-3">
        <AvatarProfesionalListado nombre={vista.nombre} photoUrl={vista.fotoUrl} />
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-start gap-2">
            <h2 className="min-w-0 flex-1 break-words text-xl font-bold leading-tight tracking-tight text-ink sm:text-2xl">
              {vista.nombre}
            </h2>
            <InsigniaVerificacion activa={vista.datosVerificados} compacta />
          </div>
          <p className="enlace-icono mt-0.5 text-muted">
            <IconoCercalud nombre={iconoArea(vista.areaCodigo)} size={15} className="shrink-0 text-menta" />
            <span>
              {vista.especialidad} · {vista.area}
              {ejemplo ? " · Dato de ejemplo" : ""}
            </span>
          </p>
          {vista.resumenEnfoque ? (
            <p className="mt-0.5 text-sm text-muted">Enfoque: {vista.resumenEnfoque}</p>
          ) : null}
          {vista.resumenEstudios ? (
            <p className="mt-0.5 text-sm text-muted">Estudios: {vista.resumenEstudios}</p>
          ) : null}
          <ul className="mt-2 grid gap-2 text-sm">
            {vista.sedes.map((sede) => {
              const detalle = sede.turnos
                .flatMap((turno) => turno.lineas.map((linea) => linea.detalle))
                .filter(Boolean)
                .join(" · ");
              return (
                <li key={sede.placeId} className="flex gap-2">
                  <IconoCercalud nombre="centro-salud" size={16} className="mt-0.5 shrink-0 text-menta" />
                  <div className="min-w-0">
                    <span className="font-semibold text-ink">
                      {sede.placeName}
                      {sede.locality ? ` · ${sede.locality}` : ""}
                    </span>
                    {detalle ? (
                      <p className="enlace-icono mt-0.5 text-muted">
                        <IconoCercalud nombre="reloj" size={13} className="shrink-0 text-menta/90" />
                        <span>{detalle}</span>
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Link>
  );
}