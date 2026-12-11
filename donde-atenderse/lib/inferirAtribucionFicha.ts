import type { RolActualizacionFicha } from "@/lib/actualizacionFicha";

/** Heurística para fichas antiguas sin `updatedByRole` guardado. */
export function inferirRolCargaProfesional(input: {
  userId: string | null;
  userRole?: string | null;
}): RolActualizacionFicha {
  if (input.userId && input.userRole === "profesional") return "profesional";
  if (!input.userId) return "admin";
  return "";
}

export function tieneHorarioProfesionalEnAsistencia(fila: {
  professionalDays: string;
  professionalTime: string;
  professionalShift: string;
  professionalScheduleNote?: string;
}): boolean {
  return Boolean(
    fila.professionalScheduleNote?.trim() ||
      fila.professionalDays.trim() ||
      fila.professionalTime.trim() ||
      fila.professionalShift.trim(),
  );
}

export function tieneHorarioLugarEnAsistencia(fila: {
  placeDays: string;
  placeTime: string;
  placeShift: string;
}): boolean {
  return Boolean(fila.placeDays.trim() || fila.placeTime.trim() || fila.placeShift.trim());
}