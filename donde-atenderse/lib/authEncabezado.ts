import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";

function claveSesion() {
  const valor = process.env.AUTH_SECRET?.trim() ?? "";
  if (valor.length < 32) return null;
  if (process.env.NODE_ENV === "production" && valor === "cambia-esta-frase-por-una-larga-y-minima-de-32-caracteres") {
    return null;
  }
  return new TextEncoder().encode(valor);
}

/** Solo el rol para el enlace del panel; evita joins pesados en cada página pública. */
export async function usuarioActualEncabezado(): Promise<{ role: string } | null> {
  const clave = claveSesion();
  if (!clave) return null;
  const jar = await cookies();
  const token = jar.get("sesion")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, clave);
    if (!payload.sub) return null;
    return await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { role: true },
    });
  } catch {
    return null;
  }
}