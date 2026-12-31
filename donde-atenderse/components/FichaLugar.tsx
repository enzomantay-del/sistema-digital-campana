import Image from "next/image";
import Link from "next/link";
import { IconoCercalud, iconoLugar } from "@/components/iconos/IconoCercalud";
import { HorarioLugarPublico } from "@/components/HorarioLugarPublico";
import { ListaHorarioTexto } from "@/components/ListaHorarioTexto";
import { ListaObrasCompacta } from "@/components/ListaObrasCompacta";
import { EnlacesContactoLugar } from "@/components/EnlacesContactoLugar";
import { ListaServiciosLugar } from "@/components/ListaServiciosLugar";
import { resumenEspecialidadesLugar } from "@/lib/resumenEspecialidadesLugar";
import { tieneContactosEnCampo } from "@/lib/contactosCampo";
import { InsigniaVerificacion } from "@/components/InsigniaVerificacion";
import { enlaceMaps, etiquetaLugar } from "@/lib/format";
import { CompartirFichaLugar } from "@/components/CompartirFichaLugar";
import { CompartirFichaPie } from "@/components/CompartirFichaPie";
import { EncabezadoFichaPublica } from "@/components/EncabezadoFichaPublica";
import type { VistaLugar } from "@/lib/view";

export function FichaLugar({
  vista,
  ejemplo = false,
  enlazar = true,
  mostrarProfesionalesEnFicha = false,
  compartir,
}: {
  vista: VistaLugar;
  ejemplo?: boolean;
  enlazar?: boolean;
  /** En el panel se puede previsualizar el listado; en la ficha pública va solo el resumen. */
  mostrarProfesionalesEnFicha?: boolean;
  compartir?: { id: string; urlFicha: string; estampaFicha: number };
}) {
  return (
    <article className="tarjeta grid w-full max-w-full min-w-0 gap-6 sm:gap-8">
      <div className="grid min-w-0 gap-2">
        <EncabezadoFichaPublica
          media={
            vista.logoUrl ? (
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-line bg-white shadow-sm sm:h-28 sm:w-28">
                <Image
                  src={vista.logoUrl}
                  alt={`Logo de ${vista.nombre}`}
                  fill
                  className="object-contain p-1.5"
                  sizes="(max-width: 640px) 96px, 112px"
                  unoptimized
                />
              </div>
            ) : undefined
          }
          etiqueta={
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-semibold leading-snug text-menta sm:text-sm sm:uppercase sm:tracking-[0.08em]">
              <IconoCercalud nombre={iconoLugar(vista.kind)} size={15} className="shrink-0 text-menta" />
              <span className="min-w-0 break-words">
                {etiquetaLugar(vista.kind)} · {vista.localidad}
              </span>
            </p>
          }
          titulo={vista.nombre}
          insignia={<InsigniaVerificacion activa={vista.datosVerificados} tamanoFicha />}
        />
        {vista.direccion ? (
          ejemplo ? (
            <p>{vista.direccion}</p>
          ) : (
            <a
              href={enlaceMaps(vista.direccion, vista.localidad, vista.nombre)}
              target="_blank"
              rel="noopener noreferrer"
              className="enlace-icono w-fit font-medium text-link underline-offset-2 hover:underline"
            >
              <IconoCercalud nombre="ubicacion" size={18} className="text-menta" />
              {vista.direccion}
            </a>
          )
        ) : null}
        {ejemplo ? <p className="text-base text-warn">Dato de ejemplo.</p> : null}
      </div>

      <HorarioLugarPublico
        scheduleNote={vista.scheduleNote}
        lineasFallback={vista.horarioLineas}
        textoFallback={vista.horarioLugar}
      />

      {vista.cantidadProfesionales > 0 || vista.especialidadesEnFicha.length > 0 ? (
        <section className="grid gap-4">
          <h2 className="enlace-icono text-2xl font-semibold">
            <IconoCercalud nombre="profesional" size={26} className="shrink-0 text-menta" />
            Quién atiende
          </h2>
          {vista.especialidadesEnFicha.length > 0 ? (
            <p className="text-base leading-relaxed text-muted">
              {resumenEspecialidadesLugar(vista.especialidadesEnFicha)}
            </p>
          ) : (
            <p className="text-muted">
              {vista.cantidadProfesionales === 1
                ? "Hay 1 profesional publicado en este lugar."
                : `Hay ${vista.cantidadProfesionales} profesionales publicados en este lugar.`}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {vista.especialidadesEnFicha.length > 0 ? (
              <Link
                href={`/lugar/${vista.placeId}/especialidades`}
                className="boton boton-ficha-publica sm:w-auto"
              >
                <IconoCercalud nombre="areas" size={18} className="shrink-0 text-white" />
                Ver especialidades y profesionales
              </Link>
            ) : (
              <Link
                href={`/lugar/${vista.placeId}/profesionales`}
                className="boton boton-ficha-publica sm:w-auto"
              >
                <IconoCercalud nombre="profesional" size={18} className="shrink-0 text-white" />
                Ver profesionales ({vista.cantidadProfesionales})
              </Link>
            )}
          </div>
        </section>
      ) : null}

      {mostrarProfesionalesEnFicha && vista.bloques.length > 0 ? (
        <div className="grid gap-6 border-t border-line pt-6">
          <p className="text-sm font-semibold text-muted">Vista previa del detalle por profesional</p>
          {vista.bloques.map((bloque) => (
            <section key={bloque.shift} className="grid gap-4">
              <h3 className="text-xl font-semibold">{bloque.titulo}</h3>
              {bloque.lineas.map((linea) => (
                <div key={linea.id} className="border-t border-line pt-4">
                  {enlazar && linea.personaId ? (
                    <Link href={`/profesional/${linea.personaId}`} className="text-xl font-semibold text-link">
                      {linea.rotulo}
                    </Link>
                  ) : (
                    <p className="text-xl font-semibold">{linea.rotulo}</p>
                  )}
                  {linea.horarioLineas.length > 0 || linea.detalle ? (
                    <div className="mt-1">
                      <ListaHorarioTexto
                        lineas={linea.horarioLineas.length > 0 ? linea.horarioLineas : [linea.detalle]}
                      />
                    </div>
                  ) : null}
                  <p className="mt-2 text-xs text-muted">{linea.actualizacion}</p>
                </div>
              ))}
            </section>
          ))}
        </div>
      ) : null}

      {vista.sedesDondeAtiende.length > 0 ? (
        <section className="grid gap-3">
          <h2 className="enlace-icono text-2xl font-semibold">
            <IconoCercalud nombre="ubicacion" size={24} className="shrink-0 text-menta" />
            Dónde atendés
          </h2>
          <ul className="grid gap-2">
            {vista.sedesDondeAtiende.map((sede) => (
              <li key={sede.placeId}>
                {enlazar ? (
                  <Link href={`/lugar/${sede.placeId}`} className="font-semibold text-link">
                    {sede.nombre}
                  </Link>
                ) : (
                  <span className="font-semibold">{sede.nombre}</span>
                )}
                <span className="text-muted">
                  {" "}
                  · {sede.localidad} ({sede.etiquetaTipo})
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {vista.serviciosEnCentro.length > 0 ? (
        <section className="grid gap-3">
          <h2 className="enlace-icono text-2xl font-semibold">
            <IconoCercalud nombre="estudios" size={24} className="shrink-0 text-menta" />
            Laboratorio e imágenes en el lugar
          </h2>
          <ul className="grid gap-2">
            {vista.serviciosEnCentro.map((servicio) => (
              <li key={servicio.placeId}>
                {enlazar ? (
                  <Link href={`/lugar/${servicio.placeId}`} className="font-semibold text-link">
                    {servicio.nombre}
                  </Link>
                ) : (
                  <span className="font-semibold">{servicio.nombre}</span>
                )}
                <span className="text-muted"> · {servicio.etiquetaTipo}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {vista.serviciosPorCategoria.length > 0 ? (
        <section className="grid gap-3">
          <h2 className="enlace-icono text-2xl font-semibold">
            <IconoCercalud nombre="areas" size={24} className="shrink-0 text-menta" />
            Servicios
          </h2>
          <ListaServiciosLugar bloques={vista.serviciosPorCategoria} />
        </section>
      ) : null}

      {vista.atencionSistemaPublico ? (
        <section className="rounded-2xl border border-menta bg-[#e8f7f3] px-4 py-3 text-sm">
          <p className="font-semibold text-ink">Sistema público de salud</p>
          <p className="mt-1 text-muted">{vista.obrasNota}</p>
        </section>
      ) : null}
      {!vista.atencionSistemaPublico && vista.obrasNota ? (
        <p className="text-sm text-muted">{vista.obrasNota}</p>
      ) : null}
      {vista.mostrarObrasLista && vista.obras.length > 0 ? (
        <ListaObrasCompacta obras={vista.obras} etiqueta="Obras sociales" />
      ) : null}

      {tieneContactosEnCampo(vista.whatsapp) || tieneContactosEnCampo(vista.telefono) ? (
        <section className="grid gap-3">
          <h2 className="enlace-icono text-xl font-semibold">
            <IconoCercalud nombre="contacto-directo" size={22} className="shrink-0 text-menta" />
            Contacto
          </h2>
          <EnlacesContactoLugar whatsapp={vista.whatsapp} telefono={vista.telefono} ejemplo={ejemplo} />
        </section>
      ) : null}
      {compartir ? (
        <CompartirFichaPie
          boton={
            <CompartirFichaLugar
              urlFicha={compartir.urlFicha}
              estampaFicha={compartir.estampaFicha}
              nombre={vista.nombre}
              tipo={vista.tipo}
              localidad={vista.localidad}
              direccion={vista.direccion}
            />
          }
        />
      ) : null}
      <p className="text-xs text-muted">{vista.actualizacion}</p>
    </article>
  );
}