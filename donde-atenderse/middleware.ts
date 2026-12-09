import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE_SESION = "sesion";

function enConstruccion() {
  const raw = process.env.CERCALUD_EN_CONSTRUCCION?.trim().toLowerCase();
  return raw === "1" || raw === "true" || raw === "si" || raw === "yes";
}

const RUTAS_ABIERTAS = [
  "/en-construccion",
  "/entrar",
  "/panel",
  "/api",
  "/soy-profesional",
  "/crear-cuenta",
  "/contacto",
  "/privacidad",
  "/terminos",
  "/robots.txt",
  "/sitemap.xml",
  "/icon.png",
];

function rutaPermitida(pathname: string) {
  return RUTAS_ABIERTAS.some((ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`));
}

/** Archivos en `public/` (logo, fuentes servidas desde la raíz, etc.). */
function esRecursoEstatico(pathname: string) {
  return /\.(png|jpe?g|gif|webp|svg|ico|woff2?)$/i.test(pathname);
}

/**
 * Fichas publicadas por link directo (WhatsApp, vista previa, envío al profesional)
 * aunque el directorio general siga en «Próximamente».
 */
function esFichaPublicaDirecta(pathname: string) {
  if (/^\/profesional\/[^/]+$/.test(pathname)) return true;
  if (/^\/lugar\/[^/]+$/.test(pathname)) return true;
  if (/^\/lugar\/[^/]+\/(profesionales|especialidades)$/.test(pathname)) return true;
  return false;
}

export function middleware(request: NextRequest) {
  if (!enConstruccion()) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/_next") || esRecursoEstatico(pathname)) return NextResponse.next();

  const sesion = request.cookies.get(COOKIE_SESION)?.value?.trim();
  if (sesion) return NextResponse.next();

  if (rutaPermitida(pathname)) return NextResponse.next();
  if (esFichaPublicaDirecta(pathname)) return NextResponse.next();

  if (pathname === "/") {
    return NextResponse.rewrite(new URL("/en-construccion", request.url));
  }

  const destino = new URL("/en-construccion", request.url);
  return NextResponse.redirect(destino);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};