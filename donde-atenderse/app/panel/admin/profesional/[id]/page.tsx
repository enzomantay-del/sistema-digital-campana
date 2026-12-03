import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorProfesional } from "@/components/EditorProfesional";
import { AccionesAdmin } from "@/components/AccionesAdmin";
import { requiereAdmin } from "@/lib/auth";
import { borradorDesdeProfesionalConFoto } from "@/lib/cargarBorradorProfesional";
import { prisma } from "@/lib/prisma";
import { matriculaListaParaPublicar } from "@/lib/matricula";
import { catalogoObras } from "@/lib/search";
import { VincularCuentaProfesionalAdmin } from "@/components/VincularCuentaProfesionalAdmin";

export default async function EditarProfesionalAdmin({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; ok?: string; motivo?: string }>;
}) {
  await requiereAdmin();
  const { id } = await params;
  const { error, ok, motivo } = await searchParams;
  const persona = await prisma.professional.findUnique({
    where: { id },
    include: {
      obras: { include: { obra: true } },
      attendances: { include: { place: true, obras: { include: { obra: true } } } },
      user: true,
    },
  });
  if (!persona) notFound();

  const borradorInicial = await borradorDesdeProfesionalConFoto(persona.id, persona, { editorEnLugar: () => false });

  const faltaMatricula = !matriculaListaParaPublicar(persona.license);

  const [lugares, obras, cuentasSinFicha] = await Promise.all([
    prisma.place.findMany({
      where: { published: true, kind: { not: "farmacia" } },
      select: { id: true, name: true, locality: true, kind: true, whatsapp: true, phone: true },
      orderBy: [{ locality: "asc" }, { name: "asc" }],
    }),
    catalogoObras(),
    persona.user
      ? []
      : prisma.user.findMany({
          where: { role: "profesional", professional: { is: null } },
          select: { id: true, name: true, email: true },
          orderBy: { name: "asc" },
        }),
  ]);

  return (
    <div className="panel-admin mx-auto grid w-full max-w-5xl gap-6">
      <section className="grid gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/panel/admin" className="font-semibold text-link">
            Volver al panel
          </Link>
          <span className="text-sm text-muted">
            {persona.published ? "Publicada" : "Sin publicar"}
            {!persona.reviewed ? " · Sin revisar" : ""}
            {persona.example ? " · Dato de ejemplo" : ""}
            {persona.user ? ` · Cuenta ${persona.user.email}` : " · Sin cuenta vinculada"}
          </span>
        </div>
        {!persona.reviewed ? (
          <p className="rounded-xl border border-amber-200/90 bg-amber-50 px-3 py-2 text-sm text-ink">
            Revisá nombre, matrícula y foto. Podés{" "}
            {persona.photoUrl?.trim() ? (
              <>
                <a
                  href={`/api/profesional/${persona.id}/foto/descargar`}
                  className="font-semibold text-link"
                  download
                >
                  descargar la foto
                </a>{" "}
                para retocarla (brillo, fondo, etc.) y volver a subirla acá. Cuando esté lista, usá «Publicar».
              </>
            ) : (
              <>pedir la foto y, cuando la suban, descargarla desde esta misma sección. Después usá «Publicar».</>
            )}
          </p>
        ) : null}
        {faltaMatricula ? (
          <p className="rounded-xl border border-amber-200/90 bg-amber-50 px-3 py-2 text-sm text-ink">
            Esta ficha no tiene matrícula cargada. Podés guardarla como borrador, pero no se publicará en el sitio hasta
            que completes la matrícula y uses «Publicar».
          </p>
        ) : null}
        <AccionesAdmin
          compacto
          acciones={[
            {
              label: "Publicar",
              href: `/api/profesional/${persona.id}/admin`,
              accionCampo: "publicar",
              id: persona.id,
              tono: "boton",
            },
            {
              label: "Bajar",
              href: `/api/profesional/${persona.id}/admin`,
              accionCampo: "bajar",
              id: persona.id,
              tono: "suave",
            },
            {
              label: "Eliminar",
              href: `/api/profesional/${persona.id}/admin`,
              accionCampo: "eliminar",
              id: persona.id,
              tono: "peligro",
              confirmar: `¿Eliminar ${persona.fullName}? No se puede deshacer.`,
            },
          ]}
        />
        {ok === "publicar" ? <p className="text-sm text-menta">Ficha publicada.</p> : null}
        {ok === "bajar" ? <p className="text-sm text-muted">Ficha sin publicar en la web.</p> : null}
        {error === "matricula" ? (
          <p className="text-sm text-warn">No se puede publicar sin matrícula. Cargala arriba, guardá y volvé a publicar.</p>
        ) : null}
        {error === "accion" ? <p className="text-sm text-warn">No se pudo completar la acción. Probá de nuevo.</p> : null}
        {ok === "vincular" ? (
          <p className="text-sm text-menta">Cuenta vinculada. El profesional ya puede entrar en «Mi ficha».</p>
        ) : null}
        {error === "vincular" ? (
          <p className="text-sm text-warn">{motivo ?? "No se pudo vincular la cuenta."}</p>
        ) : null}
        {persona.example ? (
          <p className="text-sm text-muted">
            Podés editar esta ficha de ejemplo como administrador. Sigue marcada como dato de ejemplo hasta que la
            conviertas en ficha real (sin cuenta) o la reemplacés por un profesional registrado.
          </p>
        ) : null}
      </section>
      {!persona.user ? (
        <section className="grid gap-3 rounded-2xl border border-line bg-white p-4">
          <h2 className="text-lg font-semibold text-ink">Vincular cuenta del profesional</h2>
          <VincularCuentaProfesionalAdmin professionalId={persona.id} cuentas={cuentasSinFicha} />
        </section>
      ) : null}
      <EditorProfesional
        modoAdmin
        professionalId={persona.id}
        ejemplo={persona.example}
        obras={obras}
        lugares={lugares}
        revisada={persona.reviewed}
        publicada={persona.published}
        inicial={borradorInicial}
      />
    </div>
  );
}