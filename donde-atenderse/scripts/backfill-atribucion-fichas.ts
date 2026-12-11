/**
 * Completa updatedByRole en fichas y asistencias ya cargadas.
 * Uso: npx tsx scripts/backfill-atribucion-fichas.ts
 */
import { PrismaClient } from "@prisma/client";
import {
  inferirRolCargaProfesional,
  tieneHorarioLugarEnAsistencia,
  tieneHorarioProfesionalEnAsistencia,
} from "../lib/inferirAtribucionFicha";

const prisma = new PrismaClient();

async function main() {
  const profesionales = await prisma.professional.findMany({
    include: { user: { select: { role: true } }, attendances: { include: { place: { select: { name: true } } } } },
  });

  let profActualizados = 0;
  let asistenciasActualizadas = 0;

  for (const persona of profesionales) {
    let role = persona.updatedByRole.trim();
    let ctx = persona.updatedByContext.trim();

    if (!role) {
      role = inferirRolCargaProfesional({
        userId: persona.userId,
        userRole: persona.user?.role,
      });
      if (role) {
        await prisma.professional.update({
          where: { id: persona.id },
          data: { updatedByRole: role, updatedByContext: ctx },
        });
        profActualizados += 1;
      }
    }

    if (!role) continue;

    for (const fila of persona.attendances) {
      const patch: {
        professionalUpdatedByRole?: string;
        professionalUpdatedByContext?: string;
        placeUpdatedByRole?: string;
        placeUpdatedByContext?: string;
      } = {};

      if (
        tieneHorarioProfesionalEnAsistencia(fila) &&
        !fila.professionalUpdatedByRole?.trim()
      ) {
        patch.professionalUpdatedByRole = role;
        patch.professionalUpdatedByContext = ctx;
      }

      if (tieneHorarioLugarEnAsistencia(fila) && !fila.placeUpdatedByRole?.trim()) {
        const rolLugar = persona.updatedByRole.trim() || role;
        patch.placeUpdatedByRole = rolLugar === "profesional" ? "secretaria" : rolLugar;
        patch.placeUpdatedByContext =
          patch.placeUpdatedByRole === "secretaria"
            ? fila.place.name
            : persona.updatedByContext.trim() || fila.place.name;
      }

      if (Object.keys(patch).length === 0) continue;
      await prisma.attendance.update({ where: { id: fila.id }, data: patch });
      asistenciasActualizadas += 1;
    }
  }

  const lugares = await prisma.place.findMany({ select: { id: true, updatedByRole: true, updatedByContext: true } });
  let lugaresRol = 0;
  for (const lugar of lugares) {
    if (lugar.updatedByRole.trim()) continue;
    await prisma.place.update({
      where: { id: lugar.id },
      data: { updatedByRole: "admin", updatedByContext: "" },
    });
    lugaresRol += 1;
  }

  console.log(
    JSON.stringify({
      profActualizados,
      asistenciasActualizadas,
      lugaresSinRolMarcadosAdmin: lugaresRol,
    }),
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => void prisma.$disconnect());