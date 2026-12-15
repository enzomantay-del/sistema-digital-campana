import Link from "next/link";
import { IconoCercalud, ICONO_NAV } from "@/components/iconos/IconoCercalud";
import { Marca } from "@/components/Marca";
import { destinoPanelTrasLogin, esAdmin, esSecretaria } from "@/lib/auth";
import { usuarioActualEncabezado } from "@/lib/authEncabezado";
import { mostrarDatosEjemplo, sitioEnPrelanzamiento } from "@/lib/config";
import { RUTA_PROFESIONAL_EJEMPLO } from "@/lib/ejemplo";

const ENLACES = [
  { href: "/buscar", label: "Profesionales" },
  { href: "/buscar?centros=1", label: "Centros de salud" },
  { href: "/buscar?estudios=1", label: "Laboratorios e imágenes" },
  { href: "/urgencias", label: "Urgencias" },
  { href: "/farmacia", label: "Farmacia de turno" },
  { href: "/#como-funciona", label: "Cómo funciona" },
] as const;

export async function Encabezado({ ejemplo }: { ejemplo: boolean }) {
  let usuario = null;
  try {
    usuario = await usuarioActualEncabezado();
  } catch {
    usuario = null;
  }
  const admin = esAdmin(usuario);
  const secretaria = esSecretaria(usuario);
  const enlacePanel = usuario ? destinoPanelTrasLogin(usuario) : "/soy-profesional";
  const textoPanel = usuario ? (admin ? "Administración" : secretaria ? "Mis cargas" : "Mi ficha") : "Soy profesional";
  const demo = mostrarDatosEjemplo();
  const prelanzamiento = sitioEnPrelanzamiento() && !usuario;
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-w-0 max-w-page flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 sm:gap-4">
        <Marca />
        <nav className="ml-0 hidden items-center gap-5 text-[15px] font-medium sm:ml-4 lg:flex">
          {!prelanzamiento
            ? ENLACES.map((enlace) => (
            <Link key={enlace.href} href={enlace.href} className="enlace-icono text-ink hover:text-link">
              <IconoCercalud nombre={ICONO_NAV[enlace.href]} size={22} className="shrink-0 text-menta" />
              {enlace.label}
            </Link>
          ))
            : null}
        </nav>
        <div className="flex w-full min-w-0 items-center justify-end gap-3 sm:ml-auto sm:w-auto">
          {demo && ejemplo ? (
            <Link
              href={RUTA_PROFESIONAL_EJEMPLO}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] hover:border-menta"
              title="Ver la ficha de profesional de ejemplo (foto, horarios y contacto)."
            >
              <IconoCercalud nombre="ficha" size={16} className="shrink-0 text-menta" />
              Ver ficha de ejemplo
            </Link>
          ) : null}
          <Link href={usuario ? enlacePanel : "/entrar"} className="shrink-0 text-sm font-semibold hover:text-link sm:text-[15px]">
            {prelanzamiento ? "Ingresar" : textoPanel}
          </Link>
        </div>
      </div>
      {!prelanzamiento ? (
        <nav
          className="nav-movil-corrediza mx-auto flex min-w-0 max-w-page gap-4 overflow-x-auto px-4 pb-3 text-sm font-medium lg:hidden"
          aria-label="Secciones"
        >
          {ENLACES.map((enlace) => (
          <Link key={enlace.href} href={enlace.href} className="enlace-icono shrink-0 whitespace-nowrap text-ink">
            <IconoCercalud nombre={ICONO_NAV[enlace.href]} size={20} className="shrink-0 text-menta" />
            {enlace.label}
          </Link>
        ))}
        </nav>
      ) : null}
    </header>
  );
}
