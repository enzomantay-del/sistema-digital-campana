import Link from "next/link";
import { Marca } from "@/components/Marca";
import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { enlacePedirAccesoCercalud, numeroWhatsAppCercaludLegible } from "@/lib/contactoCercalud";

export const metadata = {
  title: "Próximamente | Cercalud",
  description:
    "Estamos armando el directorio de salud del corredor de Jardín América. Profesionales pueden sumarse ahora.",
};

export default function PaginaEnConstruccion() {
  const whatsapp = enlacePedirAccesoCercalud();
  return (
    <div className="mx-auto grid min-h-[60vh] max-w-lg gap-8 py-6 sm:py-10">
      <div className="grid justify-items-center gap-4 text-center">
        <div className="flex justify-center">
          <Marca oficial destacado />
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-xs font-bold uppercase tracking-wide text-muted">
          <IconoCercalud nombre="reloj" size={16} className="text-menta" aria-hidden />
          Sitio en preparación
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">Próximamente, Cercalud</h1>
        <p className="text-base leading-relaxed text-muted">
          Estamos armando el directorio de salud del corredor — profesionales, centros, laboratorios y farmacia de
          turno en un solo lugar. Pronto vas a poder buscar quién atiende en tu pueblo y cómo contactarlo.
        </p>
      </div>

      <section className="tarjeta grid gap-4 p-6">
        <h2 className="text-lg font-semibold text-ink">¿Sos profesional de la salud?</h2>
        <p className="text-sm leading-relaxed text-muted">
          Ya podés entrar con el usuario que te pasamos, completar tu ficha o pedir acceso si todavía no tenés cuenta.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Link href="/entrar" className="boton w-full justify-center sm:w-fit">
            Ingresar a mi ficha
          </Link>
          <Link href="/soy-profesional" className="boton-suave w-full justify-center sm:w-fit">
            Cómo sumarme
          </Link>
        </div>
      </section>

      <p className="text-center text-sm text-muted">
        <a href={whatsapp} className="font-semibold text-link" target="_blank" rel="noopener noreferrer">
          Escribinos por WhatsApp
        </a>{" "}
        ({numeroWhatsAppCercaludLegible()}) si necesitás ayuda con el acceso.
      </p>
    </div>
  );
}