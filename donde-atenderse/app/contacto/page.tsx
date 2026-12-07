import Link from "next/link";
import { BloqueContactoCercalud } from "@/components/ContactoCercalud";
import { EspacioPublicitario } from "@/components/EspacioPublicitario";
import { IconoCercalud } from "@/components/iconos/IconoCercalud";

export default function PaginaContacto() {
  return (
    <div className="mx-auto grid max-w-2xl gap-6">
      <header className="grid gap-2">
        <h1 className="enlace-icono text-4xl font-bold tracking-tight">
          <IconoCercalud nombre="mensaje" size={32} className="text-menta" />
          Contacto
        </h1>
        <p className="text-muted">
          Cercalud es un directorio privado de información de salud del corredor. Para publicidad, correcciones,
          consultas sobre una ficha o pedir acceso al panel, escribinos por WhatsApp.
        </p>
      </header>
      <BloqueContactoCercalud
        titulo="Hablá con Cercalud"
        texto="Publicidad, correcciones en una ficha o pedido de acceso al panel: tocá el botón y se abre el chat de WhatsApp con un mensaje de ejemplo que podés editar."
      />
      <p className="text-sm text-muted">
        Los turnos no se gestionan desde Cercalud: contactá al profesional o al lugar desde su ficha publicada.
      </p>
      <EspacioPublicitario
        destino="principal"
        formato="leaderboard"
        descripcion="Bandeja principal: gran visibilidad para marcas del corredor en la página de contacto."
      />
      <p className="text-sm">
        <Link href="/privacidad" className="text-link hover:underline">
          Privacidad
        </Link>
        {" · "}
        <Link href="/terminos" className="text-link hover:underline">
          Términos de uso
        </Link>
      </p>
    </div>
  );
}