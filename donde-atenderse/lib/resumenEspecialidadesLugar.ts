/** Texto breve para la ficha pública (el listado completo va en /especialidades). */
export function resumenEspecialidadesLugar(especialidades: string[], maxNombres = 3): string {
  const lista = especialidades.map((item) => item.trim()).filter(Boolean);
  if (lista.length === 0) return "";

  if (lista.length === 1) {
    return `Atención en ${lista[0]}. El detalle por profesional está en el listado.`;
  }

  const muestra = lista.slice(0, maxNombres);
  const resto = lista.length - muestra.length;

  if (resto <= 0) {
    if (muestra.length === 2) {
      return `Atención en ${muestra[0]} y ${muestra[1]}. El detalle por profesional está en el listado.`;
    }
    const ultima = muestra[muestra.length - 1];
    const previas = muestra.slice(0, -1).join(", ");
    return `Atención en ${previas} y ${ultima}. El detalle por profesional está en el listado.`;
  }

  return `${lista.length} especialidades médicas (por ejemplo ${muestra.join(", ")} y otras). Entrá al listado para ver quién atiende cada una.`;
}