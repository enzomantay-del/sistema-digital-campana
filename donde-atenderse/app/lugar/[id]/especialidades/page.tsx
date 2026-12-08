import Link from "next/link";
import { notFound } from "next/navigation";
import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { FichaProfesionalEnLugar } from "@/components/FichaProfesionalEnLugar";
import { LayoutFichaPublica } from "@/components/LayoutFichaPublica";
import { especialidadesDesdeCampo } from "@/lib/especialidades";
import { agruparEspecialidadesPublicasLugar, equipoPublicadoEnLugar } from "@/lib/lugarEquipo";
import { prisma } from "@/lib/prisma";

export default async function EspecialidadesDelLugar({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lugar = await prisma.place.findUnique({ where: { id } });
  if (!lugar || !lugar.published || lugar.kind === "farmacia") notFound();
  const { profesionalesDetalle, cantidad } = await equipoPublicadoEnLugar(id);
  const institucionales = especialidadesDesdeCampo(lugar.specialties);
  const grupos = agruparEspecialidadesPublicasLugar(institucionales, profesionalesDetalle);

  return (
    <LayoutFichaPublica>
      <div className="grid gap-6">
        <header className="grid gap-2">
          <Link href={`/lugar/${lugar.id}`} className="enlace-icono text-sm font-semibold text-link">
            <IconoCercalud nombre="flecha-izq" size={16} className="text-menta" />
            Volver a {lugar.name}
          </Link>
          <h1 className="text-4xl font-bold tracking-tight">Especialidades en {lugar.name}</h1>
          <p className="text-muted">
            {lugar.locality} · {cantidad} {cantidad === 1 ? "profesional publicado" : "profesionales publicados"}
          </p>
        </header>

        {grupos.length === 0 ? (
          <p>Todavía no hay especialidades cargadas.</p>
        ) : (
          <div className="grid gap-5">
            {grupos.map(([especialidad, profesionales]) => (
              <section key={especialidad} className="grid gap-2">
                <div className="flex flex-wrap items-end justify-between gap-2 border-b border-line pb-2">
                  <h2 className="text-2xl font-bold">{especialidad}</h2>
                  {profesionales.length > 0 ? (
                    <Link
                      href={`/lugar/${lugar.id}/profesionales?especialidad=${encodeURIComponent(especialidad)}`}
                      className="text-sm font-semibold text-link"
                    >
                      {profesionales.length === 1 ? "Ver 1 profesional" : `Ver los ${profesionales.length} profesionales`}
                    </Link>
                  ) : null}
                </div>
                {profesionales.length > 0 ? (
                  <ul className="lista-profesionales-lugar">
                    {profesionales.map((persona) => (
                      <li key={persona.id}>
                        <FichaProfesionalEnLugar persona={persona} enLista />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted">
                    Especialidad ofrecida en el consultorio. Consultá recepción o el listado de profesionales.
                  </p>
                )}
              </section>
            ))}
          </div>
        )}

        <Link href={`/lugar/${lugar.id}/profesionales`} className="boton-suave w-fit">
          Ver listado completo de profesionales
        </Link>
      </div>
    </LayoutFichaPublica>
  );
}