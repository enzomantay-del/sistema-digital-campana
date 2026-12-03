import Link from "next/link";
import {
  bajarLugar,
  bajarProfesional,
  eliminarLugar,
  eliminarProfesional,
  publicarLugar,
  publicarProfesional,
} from "@/actions/admin";
import { GestionAdminLista, type FilaAdmin } from "@/components/GestionAdminLista";
import { ImportarTurneroFarmacia } from "@/components/ImportarTurneroFarmacia";
import { CrearUsuarioAdmin } from "@/components/CrearUsuarioAdmin";
import { PanelAdminSeccion } from "@/components/PanelAdminSeccion";
import { RecordatoriosInsigniaAdmin } from "@/components/RecordatoriosInsigniaAdmin";
import { EntregaAccesoWhatsApp } from "@/components/EntregaAccesoWhatsApp";
import { RegistroAccesosAdmin, type FilaAccesoAdmin } from "@/components/RegistroAccesosAdmin";
import { RespaldoBaseAdmin } from "@/components/RespaldoBaseAdmin";
import { agregarContactosSecretaria, filasRecordatorioInsignia } from "@/lib/recordatorioInsignia";
import { enlaceEntregaAccesoWhatsApp, mensajeEntregaAccesoCercalud } from "@/lib/mensajeEntregaAcceso";
import { requiereAdmin } from "@/lib/auth";
import { etiquetaArea, fecha } from "@/lib/format";
import { lugarPermiteCargaSecretaria } from "@/lib/lugarAsignacion";
import { prisma } from "@/lib/prisma";

const accionesProfesional = {
  publicar: publicarProfesional,
  bajar: bajarProfesional,
  eliminar: eliminarProfesional,
  hrefLote: "/api/admin/profesionales",
};

const accionesLugar = {
  publicar: publicarLugar,
  bajar: bajarLugar,
  eliminar: eliminarLugar,
  hrefLote: "/api/admin/lugares",
};

function filaProfesional(
  persona: {
    id: string;
    fullName: string;
    specialty: string;
    area: string;
    license: string;
    whatsapp: string;
    published: boolean;
    reviewed: boolean;
    example: boolean;
    createdAt: Date;
    user: { email: string } | null;
  },
  extra?: string,
): FilaAdmin {
  return {
    id: persona.id,
    titulo: persona.fullName.trim() || "(Sin nombre — revisar)",
    detalle: [persona.specialty || "Sin especialidad", etiquetaArea(persona.area)].filter(Boolean).join(" · "),
    extra:
      extra ??
      [
        persona.license ? `Mat. ${persona.license}` : "Sin matrícula · no publicable",
        persona.whatsapp ? `WhatsApp ${persona.whatsapp}` : null,
        persona.user?.email ?? null,
      ]
        .filter(Boolean)
        .join(" · "),
    hrefEditar: `/panel/admin/profesional/${persona.id}`,
    published: persona.published,
    reviewed: persona.reviewed,
    example: persona.example,
    area: persona.area,
  };
}

function filaLugar(
  lugar: {
    id: string;
    name: string;
    kind: string;
    locality: string;
    address: string;
    published: boolean;
    example: boolean;
    suggestedById: string | null;
    suggestedBy?: { name: string; email: string } | null;
  },
  extra?: string,
): FilaAdmin {
  return {
    id: lugar.id,
    titulo: lugar.name,
    detalle: [lugar.locality, lugar.address].filter(Boolean).join(" · "),
    extra: extra ?? (lugar.suggestedBy ? `Sugerido por ${lugar.suggestedBy.name}` : undefined),
    hrefEditar: `/panel/lugar/${lugar.id}`,
    published: lugar.published,
    example: lugar.example,
    locality: lugar.locality,
    kind: lugar.kind,
    sugerido: Boolean(lugar.suggestedById),
  };
}

export default async function PanelAdmin({
  searchParams,
}: {
  searchParams: Promise<{
    turnero_ok?: string;
    cargados?: string;
    turnero_sin?: string;
    turnero_invalidas?: string;
    turnero_error?: string;
    ok?: string;
    error?: string;
    parcial?: string;
    nuevo?: string;
  }>;
}) {
  const admin = await requiereAdmin();
  const {
    turnero_ok: turneroOk,
    cargados,
    turnero_sin: turneroSinRaw,
    turnero_invalidas: turneroInvalidasRaw,
    turnero_error: turneroError,
    ok,
    error,
    parcial,
    nuevo: nuevoUsuarioId,
  } = await searchParams;
  const cargadosN = cargados ? Number(cargados) : undefined;
  const turneroSin = turneroSinRaw ? turneroSinRaw.split("|").filter(Boolean) : undefined;
  const turneroInvalidas = turneroInvalidasRaw ? turneroInvalidasRaw.split("|").filter(Boolean) : undefined;
  const [
    profesionalesPendientes,
    lugaresSugeridos,
    profesionales,
    lugares,
    profesionalesInsignia,
    editoresSecretaria,
    usuariosPanel,
  ] = await Promise.all([
    prisma.professional.findMany({
      where: {
        reviewed: false,
        OR: [{ fullName: { not: "" } }, { photoUrl: { not: "" } }, { attendances: { some: {} } }],
      },
      include: { user: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.place.findMany({
      where: { suggestedById: { not: null }, published: false },
      include: { suggestedBy: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.professional.findMany({
      include: { user: true },
      orderBy: [{ published: "desc" }, { fullName: "asc" }],
    }),
    prisma.place.findMany({
      orderBy: [{ published: "desc" }, { locality: "asc" }, { name: "asc" }],
    }),
    prisma.professional.findMany({
      where: { published: true, reviewed: true, example: false },
      select: {
        id: true,
        fullName: true,
        specialty: true,
        updatedAt: true,
        agendaWhatsapp: true,
        whatsapp: true,
        published: true,
        reviewed: true,
        example: true,
        attendances: {
          select: {
            professionalUpdatedAt: true,
            place: { select: { id: true, name: true, whatsapp: true, kind: true } },
          },
        },
      },
    }),
    prisma.placeEditor.findMany({
      where: { user: { role: "secretaria" } },
      select: {
        placeId: true,
        user: { select: { name: true, role: true, whatsapp: true } },
        place: { select: { name: true } },
      },
    }),
    prisma.user.findMany({
      where: { role: { in: ["secretaria", "profesional"] } },
      include: {
        places: { include: { place: { select: { name: true, locality: true, kind: true } } } },
        professional: { select: { id: true, fullName: true } },
      },
      orderBy: [{ createdAt: "desc" }],
    }),
  ]);

  const filasAccesos: FilaAccesoAdmin[] = usuariosPanel.map((cuenta) => {
    const contrasenaReferencia = cuenta.contrasenaReferencia;
    const enlaceWhatsappEntrega = contrasenaReferencia
      ? enlaceEntregaAccesoWhatsApp(
          cuenta.whatsapp,
          mensajeEntregaAccesoCercalud({
            name: cuenta.name,
            email: cuenta.email,
            password: contrasenaReferencia,
            role: cuenta.role,
          }),
        )
      : null;
    return {
      id: cuenta.id,
      name: cuenta.name,
      email: cuenta.email,
      role: cuenta.role,
      whatsapp: cuenta.whatsapp,
      contrasenaReferencia,
      notaAcceso: cuenta.notaAcceso,
      createdAt: cuenta.createdAt,
      lugares: cuenta.places.map((item) => item.place),
      professionalId: cuenta.professional?.id ?? null,
      professionalName: cuenta.professional?.fullName ?? null,
      enlaceWhatsappEntrega,
    };
  });

  const recordatoriosInsignia = agregarContactosSecretaria(
    filasRecordatorioInsignia(profesionalesInsignia),
    editoresSecretaria,
  );

  const filasPendientes: FilaAdmin[] = profesionalesPendientes.map((persona) =>
    filaProfesional(persona, `Cargada el ${fecha(persona.createdAt)}`),
  );
  const filasSugeridos: FilaAdmin[] = lugaresSugeridos.map((lugar) =>
    filaLugar(
      lugar,
      [
        lugar.suggestedBy?.email ? `(${lugar.suggestedBy.email})` : null,
        !lugar.published ? "Pendiente de publicación" : null,
      ]
        .filter(Boolean)
        .join(" · "),
    ),
  );

  const cuentaRecienCreada =
    ok === "usuario" && nuevoUsuarioId
      ? filasAccesos.find((fila) => fila.id === nuevoUsuarioId) ?? null
      : null;

  const hayAvisos =
    ok === "usuario" ||
    error === "usuario" ||
    error === "correo" ||
    error === "lugares" ||
    error === "whatsapp" ||
    error === "matricula";

  return (
    <div className="panel-admin mx-auto grid w-full max-w-4xl gap-4 px-1 sm:gap-5 sm:px-0">
      <header className="panel-admin-bloque grid gap-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="grid min-w-0 flex-1 gap-1">
            <h1 className="text-2xl font-bold tracking-tight sm:text-[1.65rem]">Administración</h1>
            <p className="text-sm text-muted">
              Hola, {admin.name}. Filtrá, seleccioná varios y publicá, bajá o eliminá de una vez.
              {recordatoriosInsignia.length > 0 ? (
                <span className="mt-1 block font-semibold text-amber-800">
                  {recordatoriosInsignia.length} recordatorio
                  {recordatoriosInsignia.length === 1 ? "" : "s"} de insignia pendiente
                  {recordatoriosInsignia.length === 1 ? "" : "s"} (5 días o menos).
                </span>
              ) : null}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/panel/admin/profesional/nuevo" className="boton">
              Cargar profesional
            </Link>
            <Link href="/panel/lugar/nuevo" className="boton-suave">
              Cargar un lugar
            </Link>
            <form method="POST" action="/api/salir">
              <button className="boton-suave" type="submit">
                Salir
              </button>
            </form>
          </div>
        </div>
      </header>

      {hayAvisos ? (
        <div className="panel-admin-bloque grid gap-2">
          {ok === "usuario" ? (
            <div className="grid gap-2">
              <p className="rounded-xl border border-menta bg-[#e8f7f3] px-3 py-2 text-sm text-menta">
                Usuario creado. El correo queda en «Accesos entregados». Enviá las credenciales por WhatsApp con el botón
                de abajo.
              </p>
              {cuentaRecienCreada && cuentaRecienCreada.contrasenaReferencia ? (
                <EntregaAccesoWhatsApp
                  name={cuentaRecienCreada.name}
                  email={cuentaRecienCreada.email}
                  password={cuentaRecienCreada.contrasenaReferencia}
                  role={cuentaRecienCreada.role}
                  whatsapp={cuentaRecienCreada.whatsapp}
                />
              ) : null}
            </div>
          ) : null}
          {error === "usuario" ? <p className="text-sm text-warn">Revisá nombre, correo, contraseña y rol.</p> : null}
          {error === "correo" ? <p className="text-sm text-warn">Ya existe una cuenta con ese correo.</p> : null}
          {error === "lugares" ? (
            <p className="text-sm text-warn">Las secretarias necesitan al menos un lugar asignado.</p>
          ) : null}
          {error === "whatsapp" ? (
            <p className="text-sm text-warn">Las secretarias necesitan un WhatsApp válido para recordatorios.</p>
          ) : null}
          {error === "matricula" ? (
            <p className="text-sm text-warn">
              {parcial === "1"
                ? "Se publicaron solo las fichas que tienen matrícula. El resto sigue sin publicar hasta completar la matrícula."
                : "No se puede publicar sin matrícula. Editá la ficha, cargala, guardá y volvé a publicar."}
            </p>
          ) : null}
        </div>
      ) : null}

      <PanelAdminSeccion
        titulo="Insignia de verificación"
        descripcion="Fichas publicadas que vencen en 5 días o menos (o vencieron hace poco). WhatsApp con mensaje listo."
      >
        <RecordatoriosInsigniaAdmin filas={recordatoriosInsignia} />
      </PanelAdminSeccion>

      <PanelAdminSeccion
        titulo="Crear usuario"
        descripcion="Secretarias: asigná lugares. Profesionales: solo creá la cuenta; después vinculala a la ficha existente al editar esa ficha."
      >
        <CrearUsuarioAdmin lugares={lugares.filter((lugar) => lugarPermiteCargaSecretaria(lugar.kind))} />
      </PanelAdminSeccion>

      <PanelAdminSeccion
        titulo="Accesos entregados"
        descripcion="Correo completo, contraseña de referencia y envío por WhatsApp. Solo visible acá."
        contador={filasAccesos.length}
        colapsable
        iniciarAbierto={filasAccesos.length <= 8}
      >
        <RegistroAccesosAdmin filas={filasAccesos} />
      </PanelAdminSeccion>

      <PanelAdminSeccion titulo="Respaldo para migrar">
        <RespaldoBaseAdmin />
      </PanelAdminSeccion>

      <PanelAdminSeccion
        titulo="Fichas a revisar"
        descripcion="Lo que cargan secretarías y profesionales. Entrá a editar, descargá la foto si hace falta retocarla y publicá cuando esté lista."
      >
        <GestionAdminLista
          filas={filasPendientes}
          vacio="No hay fichas pendientes."
          etiquetaItem="ficha"
          acciones={accionesProfesional}
          filtros="profesional"
        />
      </PanelAdminSeccion>

      <PanelAdminSeccion titulo="Lugares sugeridos" descripcion="Propuestas enviadas por usuarios, sin publicar.">
        <GestionAdminLista
          filas={filasSugeridos}
          vacio="No hay sugerencias."
          etiquetaItem="lugar"
          acciones={accionesLugar}
          filtros="lugar"
        />
      </PanelAdminSeccion>

      <PanelAdminSeccion
        id="profesionales"
        titulo="Profesionales"
        descripcion="Todas las fichas. Creá una nueva o editá una existente antes de publicar."
        contador={profesionales.length}
        colapsable
        iniciarAbierto={profesionales.length <= 12}
        accion={
          <Link href="/panel/admin/profesional/nuevo" className="text-sm font-semibold text-link">
            Cargar profesional
          </Link>
        }
      >
        <GestionAdminLista
          filas={profesionales.map((persona) => filaProfesional(persona))}
          vacio="Todavía no hay fichas."
          etiquetaItem="ficha"
          acciones={accionesProfesional}
          filtros="profesional"
        />
      </PanelAdminSeccion>

      <PanelAdminSeccion titulo="Turnero de farmacias">
        <ImportarTurneroFarmacia
          turneroOk={turneroOk === "1"}
          cargados={Number.isFinite(cargadosN) ? cargadosN : undefined}
          turneroSin={turneroSin}
          turneroInvalidas={turneroInvalidas}
          turneroError={turneroError}
        />
      </PanelAdminSeccion>

      <PanelAdminSeccion
        titulo="Lugares"
        descripcion="Centros, consultorios, laboratorios e imágenes del corredor."
        contador={lugares.length}
        colapsable
        iniciarAbierto={lugares.length <= 12}
        accion={
          <Link href="/panel/lugar/nuevo" className="text-sm font-semibold text-link">
            Cargar otro
          </Link>
        }
      >
        <GestionAdminLista
          filas={lugares.map((lugar) => filaLugar(lugar))}
          vacio="Todavía no hay lugares."
          etiquetaItem="lugar"
          acciones={accionesLugar}
          filtros="lugar"
        />
      </PanelAdminSeccion>
    </div>
  );
}