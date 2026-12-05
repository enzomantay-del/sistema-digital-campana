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

export function middleware(request: NextRequest) {
  if (!enConstruccion()) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/_next")) return NextResponse.next();

  const sesion = request.cookies.get(COOKIE_SESION)?.value?.trim();
  if (sesion) return NextResponse.next();

  if (rutaPermitida(pathname)) return NextResponse.next();

  if (pathname === "/") {
    return NextResponse.rewrite(new URL("/en-construccion", request.url));
  }

  const destino = new URL("/en-construccion", request.url);
  return NextResponse.redirect(destino);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};