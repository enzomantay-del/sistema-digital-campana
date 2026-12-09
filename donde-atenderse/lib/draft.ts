import type { ObrasModoLugar } from "@/lib/placeObras";
import type { HorarioLugarData } from "@/lib/placeSchedule";

export type HorarioBorrador = {
  key: string;
  id?: string;
  placeId?: string;
  placeName: string;
  locality: string;
  address: string;
  kind: string;
  ownsPlace: boolean;
  sugerido: boolean;
  publicado: boolean;
  schedule: HorarioLugarData;
  scheduleLegacy: string | null;
  days: string[];
  shift: string;
  time: string;
  placeDays: string[];
  placeShift: string;
  placeTime: string;
  placeUpdatedAt: string | null;
  obras: string[];
  otraObra: string;
};

export type BorradorProfesional = {
  fullName: string;
  license: string;
  area: string;
  specialty: string;
  specialties: string[];
  /** Enfoque: { madre, sub } validado contra catálogo. */
  subespecialidades: { madre: string; sub: string }[];
  photoUrl: string;
  whatsapp: string;
  phone: string;
  agendaWhatsapp: string;
  agendaPhone: string;
  price: string;
  obras: string[];
  otraObra: string;
  horarios: HorarioBorrador[];
};

export type HorarioLugarBorrador = {
  key: string;
  id?: string;
  professionalId?: string;
  professionalName: string;
  specialty: string;
  specialties: string[];
  area: string;
  license: string;
  days: string[];
  shift: string;
  time: string;
  professionalDays: string[];
  professionalShift: string;
  professionalTime: string;
  professionalUpdatedAt: string | null;
};

export type EstudioBorrador = {
  key: string;
  id?: string;
  name: string;
  preparation: string;
  attention: string;
};

export type BorradorLugar = {
  name: string;
  kind: string;
  locality: string;
  address: string;
  logoUrl: string;
  whatsapp: string;
  phone: string;
  schedule: HorarioLugarData;
  scheduleNote: string;
  scheduleLegacy: string | null;
  obrasMode: ObrasModoLugar;
  obras: string[];
  otraObra: string;
  studies: EstudioBorrador[];
  /** IDs del catálogo SERVICIOS_LUGAR */
  servicios: string[];
  /** IDs de lugares vinculados (sedes u otros servicios), según tipo de ficha */
  presenciaLugares: string[];
  dutyStart: string;
  dutyEnd: string;
  dutySource: string;
};
