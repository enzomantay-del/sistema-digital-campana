import { notFound, redirect } from "next/navigation";
import { ConfirmarInsigniaBanner } from "@/components/ConfirmarInsigniaBanner";
import { EditorProfesional } from "@/components/EditorProfesional";
import { estadoInsigniaProfesional } from "@/lib/estadoInsigniaPanel";
import { AvisoFotosHosting } from "@/components/AvisoFotosHosting";
import { esSecretaria, usuarioActual } from "@/lib/auth";
import { secretariaPuedeTrabajarFichaEnLugar } from "@/lib/permisosProfesional";
import { lugarPermiteCargaSecretaria } from "@/lib/lugarAsignacion";
import { borradorDesdeProfesionalConFoto, horarioBorradorParaLugar } from "@/lib/cargarBorradorProfesional";
import { prisma } from "@/lib/prisma";
import { catalogoObras } from "@/lib/search";

export default async function EditarFichaEnLugar({
  params,
}: {
  params: Promise<{ placeId: string; professionalId: string }>;
}) {
  const { placeId, professionalId } = await params;
  const usuario = await usuarioActual();
  if (!usuario) redirect("/entrar");
  if (!esSecretaria(usuario)) redirect("/panel");
  if (!usuario.places.some((item) => item.placeId === placeId)) notFound();

  const lugar = await prisma.place.findUnique({ where: { id: placeId } });
  if (!lugar || !lugarPermiteCargaSecretaria(lugar.kind)) notFound();

  if (!(await secretariaPuedeTrabajarFichaEnLugar(usuario, professionalId, placeId))) {
    notFound();
  }

  const completo = await prisma.professional.findUnique({
    where: { id: professionalId },
    include: {
      obras: { include: { obra: true } },
      attendances: { include: { place: true, obras: { include: { obra: true } } } },
    },
  });
  if (!completo) notFound();

  const obras = await catalogoObras();
  let borrador = await borradorDesdeProfesionalConFoto(professionalId, completo, {
    placeIds: [placeId],
    editorEnLugar: () => true,
  });
  if (borrador.horarios.length === 0) {
    borrador = { ...borrador, horarios: [horarioBorradorParaLugar(lugar)] };
  }

  const insignia = estadoInsigniaProfesional({
    updatedAt: completo.updatedAt,
    published: completo.published,
    attendances: completo.attendances.map((fila) => ({ professionalUpdatedAt: fila.professionalUpdatedAt })),
  });

  return (
    <div className="grid gap-4">
      <AvisoFotosHosting />
      <p className="text-sm text-muted">
        Editás la ficha de <strong>{completo.fullName}</strong> y el horario en <strong>{lugar.name}</strong>. Los
        horarios en otros lugares los carga cada secretaría de ese lugar.
      </p>
      {insignia.mostrarAviso ? (
        <ConfirmarInsigniaBanner
          modo="secretaria"
          diasRestantes={insignia.diasRestantes}
          verificado={insignia.verificado}
          nombreProfesional={completo.fullName}
          lugarNombre={lugar.name}
          professionalId={completo.id}
          placeId={placeId}
        />
      ) : null}
      <EditorProfesional
        professionalId={completo.id}
        modoSecretaria
        placeIdEnfoque={placeId}
        obras={obras}
        lugares={[{ id: lugar.id, name: lugar.name, locality: lugar.locality, kind: lugar.kind }]}
        revisada={completo.reviewed}
        publicada={completo.published}
        volverHref={`/panel/cargas/${placeId}`}
        inicial={borrador}
      />
    </div>
  );
}