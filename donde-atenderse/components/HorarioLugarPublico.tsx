import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { ListaHorarioTexto } from "@/components/ListaHorarioTexto";
import {
  lineasHorarioLugar,
  lineasHorarioRecepcionPublico,
  lugarMuestraHorarioRecepcion,
  lugarTieneGuardia24h,
} from "@/lib/placeSchedule";

export function HorarioLugarPublico({
  scheduleNote,
  lineasFallback,
  textoFallback,
}: {
  scheduleNote: string;
  lineasFallback: string[];
  textoFallback: string;
}) {
  const guardia = lugarTieneGuardia24h(scheduleNote);
  const recepcion = guardia
    ? lineasHorarioRecepcionPublico(scheduleNote)
    : lineasHorarioLugar(scheduleNote);
  const hayRecepcion = lugarMuestraHorarioRecepcion(scheduleNote);
  const horarioSinGuardia = guardia ? recepcion : recepcion.length > 0 ? recepcion : lineasFallback;

  if (!guardia && recepcion.length === 0 && lineasFallback.length === 0 && !textoFallback.trim()) {
    return null;
  }

  return (
    <section className="grid gap-3">
      <h2 className="enlace-icono text-xl font-semibold">
        <IconoCercalud nombre="reloj" size={22} className="text-menta" />
        Horario del lugar
      </h2>
      {guardia ? (
        <div className="rounded-2xl border-2 border-warn/50 bg-gradient-to-r from-amber-50 to-white px-4 py-3 shadow-sm">
          <p className="text-lg font-bold tracking-tight text-ink">Guardia las 24 horas</p>
          <p className="text-sm text-muted">Todos los días, las 24 horas.</p>
        </div>
      ) : null}
      {guardia && hayRecepcion ? (
        <div className="grid gap-2">
          <h3 className="text-base font-semibold text-ink">Horario de recepción</h3>
          <ListaHorarioTexto
            lineas={horarioSinGuardia.length > 0 ? horarioSinGuardia : lineasHorarioLugar(scheduleNote)}
            scheduleNote={scheduleNote}
          />
        </div>
      ) : !guardia && horarioSinGuardia.length > 0 ? (
        <ListaHorarioTexto lineas={horarioSinGuardia} scheduleNote={scheduleNote} />
      ) : !guardia && textoFallback.trim() ? (
        <ListaHorarioTexto lineas={[textoFallback]} scheduleNote={scheduleNote} />
      ) : null}
    </section>
  );
}