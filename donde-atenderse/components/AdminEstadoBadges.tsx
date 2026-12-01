import type { FilaAdmin } from "@/components/GestionAdminLista";
import { etiquetaLugar } from "@/lib/format";

export function AdminEstadoBadges({ fila, tipo }: { fila: FilaAdmin; tipo: "profesional" | "lugar" }) {
  const items: { key: string; label: string; clase: string }[] = [];

  if (fila.published) {
    items.push({ key: "pub", label: tipo === "lugar" ? "Publicado" : "Publicada", clase: "bg-[#e8f7f3] text-menta" });
  } else {
    items.push({ key: "nopub", label: "Sin publicar", clase: "bg-paper text-muted" });
  }
  if (tipo === "profesional" && fila.reviewed === false) {
    items.push({ key: "rev", label: "Sin revisar", clase: "bg-amber-50 text-ink" });
  }
  if (fila.example) {
    items.push({ key: "ej", label: "Ejemplo", clase: "bg-[#f0f4ff] text-link" });
  }
  if (tipo === "lugar" && fila.sugerido) {
    items.push({ key: "sug", label: "Sugerido", clase: "bg-amber-50 text-ink" });
  }
  if (fila.kind) {
    items.push({ key: "kind", label: etiquetaLugar(fila.kind), clase: "bg-paper text-muted" });
  }

  if (items.length === 0) return null;

  return (
    <span className="inline-flex flex-wrap gap-1">
      {items.map((item) => (
        <span
          key={item.key}
          className={`inline-flex max-w-[9rem] truncate rounded-md px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide ${item.clase}`}
          title={item.label}
        >
          {item.label}
        </span>
      ))}
    </span>
  );
}