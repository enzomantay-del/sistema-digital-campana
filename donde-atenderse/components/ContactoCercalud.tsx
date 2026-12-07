import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import {
  enlaceWhatsAppCercalud,
  MENSAJE_CONSULTA_CERCALUD,
  mensajePublicidadCercalud,
  numeroWhatsAppCercaludLegible,
} from "@/lib/contactoCercalud";

/** Bloque con número visible y botón (panel, contacto, recuperar ingreso). */
export function BloqueContactoCercalud({
  mensaje = MENSAJE_CONSULTA_CERCALUD,
  titulo = "¿Dudas o consultas?",
  texto = "Escribinos por WhatsApp a Cercalud. Te ayudamos con la ficha, el acceso o el directorio.",
  compacto = false,
}: {
  mensaje?: string;
  titulo?: string;
  texto?: string;
  compacto?: boolean;
}) {
  const legible = numeroWhatsAppCercaludLegible();
  const enlace = enlaceWhatsAppCercalud(mensaje);

  if (compacto) {
    return (
      <p className="text-sm text-muted">
        {titulo}{" "}
        <a href={enlace} className="font-semibold text-link hover:underline" target="_blank" rel="noopener noreferrer">
          WhatsApp {legible}
        </a>
      </p>
    );
  }

  return (
    <section className="grid gap-3 rounded-2xl border border-line bg-[#f8fafc] px-4 py-4 sm:px-5">
      <h2 className="text-base font-semibold text-ink">{titulo}</h2>
      <p className="text-sm text-muted">{texto}</p>
      <p className="text-sm">
        <span className="font-semibold text-ink">WhatsApp: </span>
        <a href={enlace} className="font-semibold text-link hover:underline" target="_blank" rel="noopener noreferrer">
          {legible}
        </a>
      </p>
      <a href={enlace} className="boton-suave enlace-icono w-fit gap-2 text-sm" target="_blank" rel="noopener noreferrer">
        <IconoCercalud nombre="contacto-directo" size={18} className="text-link" />
        Abrir chat de WhatsApp
      </a>
    </section>
  );
}

/** Huecos comerciales: sin número en pantalla, solo enlace al chat. */
export function EnlaceConsultaEspacioPublicitario({
  formatoNombre,
  className = "mt-1 text-sm",
}: {
  formatoNombre: string;
  className?: string;
}) {
  return (
    <a
      href={enlaceWhatsAppCercalud(mensajePublicidadCercalud(formatoNombre))}
      className={`inline-flex font-semibold text-link hover:underline ${className}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      Consultar este espacio
    </a>
  );
}