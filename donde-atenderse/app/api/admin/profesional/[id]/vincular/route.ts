import { esAdmin, usuarioActual } from "@/lib/auth";
import { vincularCuentaProfesionalAdmin } from "@/actions/vincularProfesional";
import { redirigirSolicitud } from "@/lib/urlSolicitud";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await usuarioActual();
  if (!user || !esAdmin(user)) {
    return redirigirSolicitud(request, "/entrar");
  }
  const { id: professionalId } = await params;
  const formData = await request.formData();
  const userId = String(formData.get("userId") ?? "").trim();
  if (!userId) {
    return redirigirSolicitud(request, `/panel/admin/profesional/${professionalId}?error=vincular`);
  }

  const resultado = await vincularCuentaProfesionalAdmin(professionalId, userId);
  if (!resultado.ok) {
    return redirigirSolicitud(
      request,
      `/panel/admin/profesional/${professionalId}?error=vincular&motivo=${encodeURIComponent(resultado.error)}`,
    );
  }
  return redirigirSolicitud(request, `/panel/admin/profesional/${professionalId}?ok=vincular`);
}