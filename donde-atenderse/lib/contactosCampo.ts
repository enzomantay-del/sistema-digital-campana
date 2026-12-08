/** Varios WhatsApp o teléfonos fijos en un campo Place (una línea por contacto). */

export type LineaContacto = {
  etiqueta: string;
  numero: string;
};

const SEPARADOR_LINEAS = /\r?\n|;/;

/** `Etiqueta|número` o solo número; varias líneas en el mismo campo. */
export function lineasContactoDesdeCampo(raw: string | null | undefined): LineaContacto[] {
  if (!raw?.trim()) return [];
  const salida: LineaContacto[] = [];
  for (const parte of raw.split(SEPARADOR_LINEAS)) {
    const linea = parte.trim();
    if (!linea) continue;
    const barra = linea.indexOf("|");
    let etiqueta = "";
    let numero = linea;
    if (barra > 0) {
      etiqueta = linea.slice(0, barra).trim();
      numero = linea.slice(barra + 1).trim();
    }
    if (numero.replace(/\D/g, "").length < 6) continue;
    salida.push({ etiqueta, numero });
  }
  return salida;
}

export function campoDesdeLineasContacto(lineas: LineaContacto[]): string {
  const vistas: string[] = [];
  for (const item of lineas) {
    const numero = item.numero.trim();
    if (numero.replace(/\D/g, "").length < 6) continue;
    const etiqueta = item.etiqueta.trim();
    vistas.push(etiqueta ? `${etiqueta}|${numero}` : numero);
  }
  return vistas.join("\n");
}

export function normalizarCampoContacto(raw: string | null | undefined): string {
  return campoDesdeLineasContacto(lineasContactoDesdeCampo(raw));
}

export function tieneContactosEnCampo(raw: string | null | undefined): boolean {
  return lineasContactoDesdeCampo(raw).length > 0;
}

export function etiquetaBotonContacto(
  tipo: "whatsapp" | "telefono",
  linea: LineaContacto,
  indice: number,
  total: number,
): string {
  if (linea.etiqueta) return linea.etiqueta;
  const base = tipo === "whatsapp" ? "WhatsApp" : "Teléfono";
  return total > 1 ? `${base} ${indice + 1}` : base;
}