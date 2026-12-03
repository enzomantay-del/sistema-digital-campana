import Link from "next/link";
import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { enlaceEntregaAccesoWhatsApp, mensajeEntregaAccesoCercalud } from "@/lib/mensajeEntregaAcceso";
import { urlSitioPublico } from "@/lib/config";

export function EntregaAccesoWhatsApp({
  name,
  email,
  password,
  role,
  whatsapp,
  compacto,
}: {
  name: string;
  email: string;
  password: string;
  role: string;
  whatsapp: string;
  compacto?: boolean;
}) {
  const mensaje = mensajeEntregaAccesoCercalud({ name, email, password, role });
  const enlace = enlaceEntregaAccesoWhatsApp(whatsapp, mensaje);
  const urlEntrar = `${urlSitioPublico()}/entrar`;

  if (compacto) {
    return (
      <a
        href={enlace}
        target="_blank"
        rel="noopener noreferrer"
        className="boton !py-1.5 !text-xs enlace-icono gap-1.5"
      >
        <IconoCercalud nombre="contacto-directo" size={16} className="text-white" aria-hidden />
        Enviar acceso por WhatsApp
      </a>
    );
  }

  return (
    <div className="grid gap-3 rounded-xl border border-menta/40 bg-[#e8f7f3] px-3 py-3 text-sm text-ink">
      <p className="font-semibold">Listo para enviar al usuario</p>
      <dl className="grid gap-1.5 text-sm">
        <div className="grid gap-0.5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Correo de ingreso</dt>
          <dd className="break-all font-mono text-ink">{email}</dd>
        </div>
        <div className="grid gap-0.5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Contraseña</dt>
          <dd className="font-mono text-ink">{password || "— (guardala en «Contraseña de referencia» abajo)"}</dd>
        </div>
        <div className="grid gap-0.5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Link</dt>
          <dd>
            <Link href={urlEntrar} className="break-all font-semibold text-link">
              {urlEntrar}
            </Link>
          </dd>
        </div>
      </dl>
      {!whatsapp.replace(/\D/g, "") ? (
        <p className="text-xs text-muted">
          No cargaste WhatsApp en la cuenta: el botón abre WhatsApp para que elijas el chat. Si cargás el número en la
          ficha de accesos, el enlace va directo a ese contacto.
        </p>
      ) : null}
      <a href={enlace} target="_blank" rel="noopener noreferrer" className="boton w-fit enlace-icono gap-2">
        <IconoCercalud nombre="contacto-directo" size={20} className="text-white" aria-hidden />
        Abrir WhatsApp con usuario y contraseña
      </a>
    </div>
  );
}