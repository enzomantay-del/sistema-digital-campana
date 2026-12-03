type CuentaSinFicha = { id: string; name: string; email: string };

export function VincularCuentaProfesionalAdmin({
  professionalId,
  cuentas,
}: {
  professionalId: string;
  cuentas: CuentaSinFicha[];
}) {
  if (cuentas.length === 0) {
    return (
      <p className="text-sm text-muted">
        No hay cuentas de tipo profesional sin ficha. Creá un usuario (sin ficha nueva) y volvé acá para vincularlo.
      </p>
    );
  }

  return (
    <form action={`/api/admin/profesional/${professionalId}/vincular`} method="post" className="grid max-w-md gap-3">
      <p className="text-sm text-muted">
        Elegí la cuenta que usará <strong>esta</strong> ficha. No se crea una ficha nueva.
      </p>
      <label className="grid gap-1 text-sm">
        Cuenta del profesional
        <select name="userId" className="campo" required>
          <option value="">Elegir…</option>
          {cuentas.map((cuenta) => (
            <option key={cuenta.id} value={cuenta.id}>
              {cuenta.name} · {cuenta.email}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="boton w-fit">
        Vincular cuenta a esta ficha
      </button>
    </form>
  );
}