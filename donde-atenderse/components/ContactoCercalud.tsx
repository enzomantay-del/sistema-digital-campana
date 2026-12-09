import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import {
  enlaceWhatsAppCercalud,
  MENSAJE_CONSULTA_CERCALUD,
  mensajePublicidadCercalud,
} from "@/lib/contactoCercalud";

/** Contacto institucional: solo enlace al chat, sin mostrar el número en pantalla. */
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
  const enlace = enlaceWhatsAppCercalud(mensaje);

  if (compacto) {
    return (
      <p className="text-sm text-muted">
        {titulo}{" "}
        <a href={enlace} className="font-semibold text-link hover:underline" target="_blank" rel="noopener noreferrer">
          Escribinos por WhatsApp
        </a>
      </p>
    );
  }

  return (
    <section className="grid gap-3 rounded-2xl border border-line bg-[#f8fafc] px-4 py-4 sm:px-5">
      <h2 className="text-base font-semibold text-ink">{titulo}</h2>
      <p className="text-sm text-muted">{texto}</p>
      <a href={enlace} className="boton enlace-icono w-fit gap-2 text-sm" target="_blank" rel="noopener noreferrer">
        <IconoCercalud nombre="contacto-directo" size={18} className="text-white" />
        Escribinos por WhatsApp
      </a>
    </section>
  );
}

/** Huecos comerciales: enlace al chat sin número visible. */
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