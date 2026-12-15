import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { LayoutListadoConPublicidad } from "@/components/LayoutListadoConPublicidad";
import { PublicidadMovilEquivalenteColumna } from "@/components/PublicidadMovilEquivalenteColumna";
import { UrgenciasPagina } from "@/components/UrgenciasPagina";
import { lugaresUrgenciasPublicados } from "@/lib/urgencias";

export const revalidate = 60;

export default async function PaginaUrgencias() {
  const lugares = await lugaresUrgenciasPublicados();

  return (
    <LayoutListadoConPublicidad>
      <header className="grid max-w-3xl gap-2">
        <h1 className="enlace-icono text-4xl font-bold tracking-tight">
          <IconoCercalud nombre="centro-salud" size={34} className="text-menta" />
          Urgencias y guardias
        </h1>
        <p className="text-muted">
          Hospitales y centros del corredor que publican guardia o emergencias. Se ordenan por cercanía a tu ubicación o
          a la localidad que elijas.
        </p>
      </header>
      <PublicidadMovilEquivalenteColumna perfil="listado" />
      <div className="w-full max-w-3xl">
        <UrgenciasPagina lugares={lugares} />
      </div>
    </LayoutListadoConPublicidad>
  );
}