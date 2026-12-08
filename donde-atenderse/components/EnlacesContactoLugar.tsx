import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { MENSAJE_WHATSAPP } from "@/lib/constants";
import {
  etiquetaBotonContacto,
  lineasContactoDesdeCampo,
  type LineaContacto,
} from "@/lib/contactosCampo";
import { enlaceTelefono, enlaceWhatsApp } from "@/lib/format";

/** WhatsApp y teléfono con botones compactos, proporcionales al texto de la ficha. */
export function EnlacesContactoLugar({
  whatsapp,
  telefono,
  ejemplo = false,
  etiquetaWhatsapp = "WhatsApp",
  etiquetaTelefono = "Teléfono fijo",
}: {
  whatsapp?: string;
  telefono?: string;
  ejemplo?: boolean;
  etiquetaWhatsapp?: string;
  etiquetaTelefono?: string;
}) {
  const whatsapps = lineasContactoDesdeCampo(whatsapp);
  const telefonos = lineasContactoDesdeCampo(telefono);
  if (!whatsapps.length && !telefonos.length) return null;

  const boton =
    "inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-white hover:bg-accent-dark";
  const botonSuave =
    "inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-sm font-semibold text-ink hover:border-menta";

  function botonesWa(lista: LineaContacto[]) {
    return lista.map((linea, indice) => {
      const texto = etiquetaBotonContacto(
        "whatsapp",
        linea,
        indice,
        lista.length,
      );
      const etiqueta = lista.length === 1 && !linea.etiqueta ? etiquetaWhatsapp : texto;
      if (ejemplo) {
        return (
          <span key={`wa-${indice}`} className={`${boton} cursor-default opacity-80`}>
            {etiqueta}
          </span>
        );
      }
      return (
        <a
          key={`wa-${indice}`}
          className={boton}
          href={enlaceWhatsApp(linea.numero, MENSAJE_WHATSAPP)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconoCercalud nombre="mensaje" size={15} className="text-white/95" />
          {etiqueta}
        </a>
      );
    });
  }

  function botonesTel(lista: LineaContacto[]) {
    return lista.map((linea, indice) => {
      const texto = etiquetaBotonContacto(
        "telefono",
        linea,
        indice,
        lista.length,
      );
      const etiqueta = lista.length === 1 && !linea.etiqueta ? etiquetaTelefono : texto;
      if (ejemplo) {
        return (
          <span key={`tel-${indice}`} className={`${botonSuave} cursor-default opacity-80`}>
            {etiqueta}
          </span>
        );
      }
      return (
        <a key={`tel-${indice}`} className={botonSuave} href={enlaceTelefono(linea.numero)}>
          <IconoCercalud nombre="telefono" size={15} className="text-link" />
          {etiqueta}
        </a>
      );
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {botonesWa(whatsapps)}
      {botonesTel(telefonos)}
    </div>
  );
}