import { prisma } from "@/lib/prisma";
import { filtroLugarPublico } from "@/lib/publico";
import { serviciosIdsDesdeCampo } from "@/lib/placeServices";
import {
  franjasHorarioLugarPublico,
  lineasHorarioLugar,
  lugarTieneGuardia24h,
} from "@/lib/placeSchedule";

export type LugarUrgenciaPublico = {
  id: string;
  name: string;
  kind: string;
  locality: string;
  logoUrl: string;
  example: boolean;
  updatedAt: string;
  address: string;
  whatsapp: string;
  telefono: string;
  resumenGuardia: string;
};

export function lugarPublicaGuardiaUrgencias(input: {
  services: string | null;
  scheduleNote: string;
}): boolean {
  const servicios = serviciosIdsDesdeCampo(input.services ?? "");
  if (servicios.includes("emergencias")) return true;
  if (lugarTieneGuardia24h(input.scheduleNote)) return true;
  const lineas = lineasHorarioLugar(input.scheduleNote);
  if (lineas.some((linea) => /guardia/i.test(linea))) return true;
  return franjasHorarioLugarPublico(input.scheduleNote).some((franja) => franja.guardia24);
}

function resumenGuardiaLugar(input: { services: string | null; scheduleNote: string }): string {
  if (lugarTieneGuardia24h(input.scheduleNote)) return "Guardia las 24 horas";
  const servicios = serviciosIdsDesdeCampo(input.services ?? "");
  if (servicios.includes("emergencias")) return "Guardia / emergencias";
  const lineaGuardia = lineasHorarioLugar(input.scheduleNote).find((linea) => /guardia/i.test(linea));
  if (lineaGuardia) return lineaGuardia.replace(/^[^:]+:\s*/, "").trim() || lineaGuardia;
  return "Guardia o urgencias (consultar horario en la ficha)";
}

export async function lugaresUrgenciasPublicados(): Promise<LugarUrgenciaPublico[]> {
  const lugares = await prisma.place.findMany({
    where: filtroLugarPublico({ kind: { not: "farmacia" } }),
    select: {
      id: true,
      name: true,
      kind: true,
      locality: true,
      logoUrl: true,
      example: true,
      updatedAt: true,
      address: true,
      whatsapp: true,
      phone: true,
      services: true,
      scheduleNote: true,
    },
    orderBy: { name: "asc" },
  });

  return lugares
    .filter((lugar) => lugarPublicaGuardiaUrgencias(lugar))
    .map((lugar) => ({
      id: lugar.id,
      name: lugar.name,
      kind: lugar.kind,
      locality: lugar.locality,
      logoUrl: lugar.logoUrl,
      example: lugar.example,
      updatedAt: lugar.updatedAt.toISOString(),
      address: lugar.address,
      whatsapp: lugar.whatsapp,
      telefono: lugar.phone,
      resumenGuardia: resumenGuardiaLugar(lugar),
    }));
}