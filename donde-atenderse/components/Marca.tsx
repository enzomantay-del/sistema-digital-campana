import Image from "next/image";
import Link from "next/link";
import logoOficial from "../public/cercalud.png";
import marcaIcono from "../public/marca-icono.png";
import marcaNombre from "../public/marca-nombre.png";

export function Marca({
  oficial = false,
  destacado = false,
}: {
  oficial?: boolean;
  destacado?: boolean;
}) {
  if (oficial) {
    return (
      <Link href="/" className="inline-flex w-fit">
        <Image
          src={logoOficial}
          alt="Cercalud"
          priority={destacado}
          className={destacado ? "h-auto w-44 sm:w-56" : "h-auto w-36"}
          sizes={destacado ? "(max-width: 640px) 11rem, 14rem" : "9rem"}
        />
      </Link>
    );
  }

  return (
    <Link href="/" className="inline-flex items-center gap-2">
      <Image src={marcaIcono} alt="" className="size-9 shrink-0" priority sizes="36px" />
      <Image src={marcaNombre} alt="Cercalud" className="h-4 w-auto sm:h-5" priority sizes="(max-width: 640px) 120px, 154px" />
    </Link>
  );
}