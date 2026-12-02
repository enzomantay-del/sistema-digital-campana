import Image from "next/image";
import { IconoCercalud, iconoArea } from "@/components/iconos/IconoCercalud";
import { InsigniaVerificacion } from "@/components/InsigniaVerificacion";
import { EnlacesContactoLugar } from "@/components/EnlacesContactoLugar";
import { SedesProfesionalFicha } from "@/components/SedesProfesionalFicha";
import { CompartirFichaProfesional } from "@/components/CompartirFichaProfesional";
import { EnfoquesProfesionalFicha } from "@/components/EnfoquesProfesionalFicha";
import type { VistaProfesional } from "@/lib/view";

export function FichaProfesional({
  vista,
  ejemplo = false,
  enlazar = true,
  compartir,
}: {
  vista: VistaProfesional;
  ejemplo?: boolean;
  enlazar?: boolean;
  /** Datos para compartir en WhatsApp (solo fichas publicadas en la web). */
  compartir?: { id: string; urlFicha: string };
}) {
  const cantidadSedes = vista.sedes.length;
  const fichaDensa = cantidadSedes >= 3;

  return (
    <article className={`tarjeta grid min-w-0 ${fichaDensa ? "gap-5" : "gap-6 sm:gap-8"}`}>
      <header className="grid min-w-0 gap-2">
        <div className="flex items-start gap-3 sm:gap-4">
          {vista.fotoUrl ? (
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-line bg-white shadow-sm sm:h-28 sm:w-28 md:h-32 md:w-32">
              <Image
                src={vista.fotoUrl}
                alt={`Foto de ${vista.nombre}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 80px, (max-width: 768px) 112px, 128px"
                unoptimized
              />
            </div>
          ) : null}
          <div className="grid min-w-0 flex-1 gap-1.5 sm:gap-2">
            <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-semibold leading-snug text-menta sm:text-sm sm:uppercase sm:tracking-[0.08em]">
              <IconoCercalud nombre={iconoArea(vista.areaCodigo)} size={15} className="shrink-0 text-menta" />
              <span className="min-w-0 break-words">
                {vista.especialidad} · {vista.area}
              </span>
            </p>
            <div className="flex flex-wrap items-start gap-x-2 gap-y-1.5">
              <h1 className="min-w-0 basis-full break-words text-[1.35rem] font-bold leading-tight tracking-tight sm:basis-auto sm:flex-1 sm:text-3xl lg:text-4xl">
                {vista.nombre}
              </h1>
              <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:ml-0">
                {compartir ? (
                  <CompartirFichaProfesional
                    id={compartir.id}
                    urlFicha={compartir.urlFicha}
                    nombre={vista.nombre}
                    especialidad={vista.especialidad}
                    localidades={[...new Set(vista.sedes.map((s) => s.locality).filter(Boolean))]}
                  />
                ) : null}
                <InsigniaVerificacion activa={vista.datosVerificados} compacta />
              </div>
            </div>
            {vista.matricula ? (
              <p className="enlace-icono text-sm text-muted">
                <IconoCercalud nombre="sello" size={15} className="shrink-0 text-menta" />
                Matrícula {vista.matricula}
              </p>
            ) : null}
            <EnfoquesProfesionalFicha enfoques={vista.enfoques} />
          </div>
        </div>
        {ejemplo ? <p className="text-base text-warn">Dato de ejemplo.</p> : null}
      </header>

      {vista.sedes.length === 0 ? (
        <p>Todavía no cargó dónde atiende.</p>
      ) : (
        <SedesProfesionalFicha sedes={vista.sedes} fichaDensa={fichaDensa} ejemplo={ejemplo} enlazar={enlazar} />
      )}

      {vista.precio ? (
        <p className="text-base text-ink">
          Precio de la consulta: <span className="font-semibold">{vista.precio}</span>
          {vista.precioFecha ? (
            <span className="ml-1 text-xs font-normal text-muted">
              {" "}
              · Precio actualizado el {vista.precioFecha}
            </span>
          ) : null}
        </p>
      ) : null}

      {vista.agendaWhatsapp || vista.agendaTelefono ? (
        <section className="grid gap-3">
          <h2 className="enlace-icono text-xl font-semibold">
            <IconoCercalud nombre="contacto-directo" size={22} className="shrink-0 text-menta" />
            Agenda del profesional
          </h2>
          <p className="text-sm text-muted">Contacto de secretaría del médico (válido para todas sus sedes).</p>
          <EnlacesContactoLugar
            whatsapp={vista.agendaWhatsapp}
            telefono={vista.agendaTelefono}
            ejemplo={ejemplo}
            etiquetaWhatsapp="WhatsApp agenda"
            etiquetaTelefono="Teléfono agenda"
          />
        </section>
      ) : null}
      <p className="text-xs text-muted">{vista.actualizacion}</p>
    </article>
  );
}