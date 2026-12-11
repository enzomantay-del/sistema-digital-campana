/** Prácticas que suelen realizarse en consultorio fonoaudiológico. */

export const ESTUDIOS_FONOAUDIOLOGICOS = [
  "Audiometría",
  "Logoaudiometría",
  "Impedanciometría",
] as const;

export type EstudioFonoaudiologico = (typeof ESTUDIOS_FONOAUDIOLOGICOS)[number];

export const IDS_SERVICIO_ESTUDIO_FONOAUDIO: Record<EstudioFonoaudiologico, string> = {
  Audiometría: "audiometria",
  "Logoaudiometría": "logoaudiometria",
  Impedanciometría: "impedanciometria",
};

export const IDS_ESTUDIOS_FONOAUDIOLOGICOS = new Set(Object.values(IDS_SERVICIO_ESTUDIO_FONOAUDIO));

export function esEstudioFonoaudiologico(texto: string): boolean {
  const t = texto.trim();
  return (ESTUDIOS_FONOAUDIOLOGICOS as readonly string[]).includes(t);
}

/** Mismo orden que en el catálogo (audiometría, logoaudiometría, impedanciometría). */
export function ordenarEstudiosFonoaudiologicos(nombres: string[]): EstudioFonoaudiologico[] {
  const set = new Set(nombres.filter(esEstudioFonoaudiologico));
  return ESTUDIOS_FONOAUDIOLOGICOS.filter((item) => set.has(item));
}

export function textoEstudiosFonoaudiologicos(nombres: string[]): string {
  const ordenados = ordenarEstudiosFonoaudiologicos(nombres);
  return ordenados.join(" · ");
}
