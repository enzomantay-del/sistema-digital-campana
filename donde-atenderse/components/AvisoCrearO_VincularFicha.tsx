export function AvisoCrearOVincularFicha({ primeraVez }: { primeraVez: boolean }) {
  if (!primeraVez) return null;
  return (
    <p className="rounded-xl border border-sky-200/90 bg-sky-50 px-3 py-2 text-sm text-ink leading-relaxed">
      Estás armando tu ficha en Cercalud. Completá tus datos y guardá. Si un centro de salud{" "}
      <strong>ya te cargó</strong> con tu matrícula, pedí a administración que <strong>vincule</strong> tu cuenta en
      lugar de duplicar la ficha.
    </p>
  );
}