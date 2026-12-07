import { BloqueContactoCercalud } from "@/components/ContactoCercalud";
import { PanelBarraSesion } from "@/components/PanelBarraSesion";
import { esProfesional, usuarioActual } from "@/lib/auth";

export default async function LayoutPanel({ children }: { children: React.ReactNode }) {
  const usuario = await usuarioActual();
  const mostrarContactoPanel =
    usuario && (usuario.role === "admin" || usuario.role === "secretaria" || esProfesional(usuario));

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6">
      {usuario ? <PanelBarraSesion usuario={usuario} /> : null}
      {children}
      {mostrarContactoPanel && !esProfesional(usuario) ? (
        <BloqueContactoCercalud
          titulo="Contacto con Cercalud"
          texto="Secretaría o administración: ante cualquier duda sobre cargas, accesos o publicación, escribinos por WhatsApp."
        />
      ) : null}
    </div>
  );
}