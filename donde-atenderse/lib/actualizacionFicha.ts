import { fecha } from "@/lib/format";

export type RolActualizacionFicha = "admin" | "secretaria" | "profesional" | "";

export function atribucionAlGuardar(
  user: { role: string; name: string; places?: { place: { name: string } }[] },
  opts: { modo?: "admin" | "secretaria" | "propio"; placeName?: string },
): { updatedByRole: RolActualizacionFicha; updatedByContext: string } {
  const modo = opts.modo ?? user.role;
  if (modo === "admin" || user.role === "admin") {
    return { updatedByRole: "admin", updatedByContext: "" };
  }
  if (modo === "secretaria" || user.role === "secretaria") {
    const lugar =
      opts.placeName?.trim() ||
      user.places?.find((item) => item.place.name)?.place.name ||
      "";
    return { updatedByRole: "secretaria", updatedByContext: lugar };
  }
  return { updatedByRole: "profesional", updatedByContext: "" };
}

/** Cómo se nombra en la ficha pública quién tocó los datos por última vez. */
export function etiquetaPublicaActualizador(
  role: string | null | undefined,
  context: string | null | undefined,
  opts?: { professionalName?: string },
): string | null {
  const r = role?.trim() as RolActualizacionFicha;
  const ctx = context?.trim() ?? "";
  if (r === "admin") return "Cercalud (administración)";
  if (r === "secretaria") {
    return ctx ? `la secretaría de ${ctx}` : "la secretaría del centro";
  }
  if (r === "profesional") {
    const nom = opts?.professionalName?.trim();
    if (nom) return `el/la profesional ${nom}`;
    return "el/la profesional";
  }
  return null;
}

export function fraseActualizacionDirectorio(
  fechaValor: Date | null,
  role: string | null | undefined,
  context: string | null | undefined,
  opts?: { professionalName?: string },
): string {
  const quien = etiquetaPublicaActualizador(role, context, opts);
  if (!fechaValor) {
    return quien ? `Datos cargados por ${quien}.` : "Información publicada en el directorio Cercalud.";
  }
  if (!quien) return `Última revisión en el directorio: ${fecha(fechaValor)}.`;
  return `Actualizado el ${fecha(fechaValor)} por ${quien}.`;
}

/** Texto bajo cada sede/horario en la ficha pública. */
export function fraseActualizacionLineaHorario(
  fechaValor: Date | null,
  source: "profesional" | "lugar",
  atribucion: {
    professionalUpdatedByRole?: string | null;
    professionalUpdatedByContext?: string | null;
    placeUpdatedByRole?: string | null;
    placeUpdatedByContext?: string | null;
    placeName: string;
    professionalName: string;
    fallbackProfessionalRole?: string | null;
    fallbackProfessionalContext?: string | null;
  },
): string {
  if (source === "lugar") {
    const role = atribucion.placeUpdatedByRole?.trim() || "secretaria";
    const ctx = atribucion.placeUpdatedByContext?.trim() || atribucion.placeName;
    return fraseActualizacionDirectorio(fechaValor, role, ctx);
  }
  const role =
    atribucion.professionalUpdatedByRole?.trim() || atribucion.fallbackProfessionalRole?.trim() || "";
  const ctx = atribucion.professionalUpdatedByContext?.trim() || atribucion.fallbackProfessionalContext?.trim() || "";
  return fraseActualizacionDirectorio(fechaValor, role, ctx, {
    professionalName: atribucion.professionalName,
  });
}