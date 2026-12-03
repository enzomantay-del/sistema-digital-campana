import Link from "next/link";

export function SinFichaVinculadaProfesional({ nombre, email }: { nombre: string; email: string }) {
  return (
    <div className="tarjeta mx-auto grid max-w-lg gap-4 p-6">
      <h1 className="text-2xl font-bold text-ink">Cuenta sin ficha vinculada</h1>
      <p className="text-sm text-muted leading-relaxed">
        Entraste como <strong className="text-ink">{nombre}</strong> ({email}). Todavía no tenés una ficha asignada a
        esta cuenta.
      </p>
      <p className="text-sm text-muted leading-relaxed">
        Si ya cargaron tu ficha en Cercalud (por ejemplo desde un centro de salud), pedí a{" "}
        <strong className="text-ink">administración</strong> que <strong className="text-ink">vincule</strong> tu
        cuenta con esa ficha. No hace falta crear una ficha nueva ni duplicar la matrícula.
      </p>
      <p className="text-sm text-muted leading-relaxed">
        Si todavía no estás en el directorio,{" "}
        <Link href="/contacto" className="font-semibold text-link">
          contactanos
        </Link>{" "}
        o mirá{" "}
        <Link href="/soy-profesional" className="font-semibold text-link">
          cómo sumarse
        </Link>
        .
      </p>
      <form method="POST" action="/api/salir">
        <button type="submit" className="boton-suave">
          Salir
        </button>
      </form>
    </div>
  );
}