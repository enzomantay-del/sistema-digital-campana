import { ColumnaPublicidad } from "@/components/ColumnaPublicidad";
import { PublicidadMovilEquivalenteColumna } from "@/components/PublicidadMovilEquivalenteColumna";

export function LayoutFichaPublica({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid w-full min-w-0 max-w-page items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)] lg:gap-5">
      <div className="max-w-full min-w-0">{children}</div>
      <PublicidadMovilEquivalenteColumna perfil="editorial" anchoPantalla="lg" />
      <div className="hidden min-w-0 max-lg:min-w-0 lg:block lg:sticky lg:top-24">
        <ColumnaPublicidad />
      </div>
    </div>
  );
}