export const MODOS_OBRAS_LUGAR = [
  {
    id: "sistema_publico",
    label: "Sistema público de salud",
    descripcion:
      "Atención gratuita del Estado provincial. No atiende obras sociales ni cobra consultas particulares.",
  },
  {
    id: "por_profesional",
    label: "Por profesional",
    descripcion: "Cada médico carga sus obras sociales. En la ficha del lugar no se lista un padrón único.",
  },
  {
    id: "del_lugar",
    label: "Del lugar",
    descripcion: "El centro publica un listado único de obras sociales (sanatorio, laboratorio, etc.).",
  },
  {
    id: "mixto",
    label: "Mixto",
    descripcion: "Listado del lugar y aclaración de que puede variar según el profesional.",
  },
] as const;

export type ObrasModoLugar = (typeof MODOS_OBRAS_LUGAR)[number]["id"];

/** Hospitales públicos, policonsultorios y CAPS (no sanatorios ni consultorios privados). */
export function kindLugarSistemaPublicoSalud(kind: string): boolean {
  return kind === "hospital" || kind === "policonsultorio" || kind === "caps";
}

export function obrasModoDefault(kind: string): ObrasModoLugar {
  if (kindLugarSistemaPublicoSalud(kind)) return "sistema_publico";
  if (kind === "consultorio") return "por_profesional";
  return "del_lugar";
}

export function obrasModoEfectivo(kind: string, modo: string | null | undefined): ObrasModoLugar {
  if (modo === "sistema_publico" || modo === "por_profesional" || modo === "del_lugar" || modo === "mixto") {
    return modo;
  }
  return obrasModoDefault(kind);
}

export function presentacionObrasLugar(modo: ObrasModoLugar, obras: string[]) {
  if (modo === "sistema_publico") {
    return {
      mostrarLista: false,
      nota: "Integra el sistema público de salud de la provincia: la atención es gratuita. No gestiona obras sociales ni cobra consultas particulares.",
      atencionSistemaPublico: true,
    };
  }
  if (modo === "por_profesional") {
    return {
      mostrarLista: false,
      nota: "Las obras sociales dependen de cada profesional. Revisá su ficha antes de ir.",
      atencionSistemaPublico: false,
    };
  }
  if (modo === "mixto") {
    return {
      mostrarLista: obras.length > 0,
      nota:
        obras.length > 0
          ? "Listado del lugar. Algún profesional puede atender otras obras sociales: confirmá en su ficha."
          : null,
      atencionSistemaPublico: false,
    };
  }
  return {
    mostrarLista: obras.length > 0,
    nota: null as string | null,
    atencionSistemaPublico: false,
  };
}

export function lugarAtiendeObra(
  modo: ObrasModoLugar,
  obrasLugar: string[],
  obraBuscada: string,
  obrasProfesionalesEnLugar: string[],
) {
  if (!obraBuscada) return true;
  if (modo === "sistema_publico") return false;
  if (modo === "por_profesional") {
    return obrasProfesionalesEnLugar.includes(obraBuscada);
  }
  if (modo === "del_lugar") {
    return obrasLugar.includes(obraBuscada);
  }
  return obrasLugar.includes(obraBuscada) || obrasProfesionalesEnLugar.includes(obraBuscada);
}