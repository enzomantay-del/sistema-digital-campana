export function ListaEspecialidadesLugar({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="pastilla pastilla-compacta pastilla-activa text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}