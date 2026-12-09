import { IconoCercalud } from "@/components/iconos/IconoCercalud";
import { MENSAJE_WHATSAPP } from "@/lib/constants";
import {
  etiquetaBotonContacto,
  lineasContactoDesdeCampo,
  type LineaContacto,
} from "@/lib/contactosCampo";
import { enlaceTelefono, enlaceWhatsApp } from "@/lib/format";

/** WhatsApp y teléfono con los mismos estilos que el resto de la ficha pública (.boton / .boton-suave). */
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

  const claseBoton = "boton boton-ficha-publica";
  const claseBotonSuave = "boton-suave boton-ficha-publica";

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
          <span key={`wa-${indice}`} className={`${claseBoton} cursor-default opacity-80`}>
            {etiqueta}
          </span>
        );
      }
      return (
        <a
          key={`wa-${indice}`}
          className={claseBoton}
          href={enlaceWhatsApp(linea.numero, MENSAJE_WHATSAPP)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconoCercalud nombre="mensaje" size={18} className="shrink-0 text-white" />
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
          <span key={`tel-${indice}`} className={`${claseBotonSuave} cursor-default opacity-80`}>
            {etiqueta}
          </span>
        );
      }
      return (
        <a key={`tel-${indice}`} className={claseBotonSuave} href={enlaceTelefono(linea.numero)}>
          <IconoCercalud nombre="telefono" size={18} className="shrink-0 text-link" />
          {etiqueta}
        </a>
      );
    });
  }

  return (
    <div className="flex flex-wrap items-stretch gap-2 sm:items-center">
      {botonesWa(whatsapps)}
      {botonesTel(telefonos)}
    </div>
  );
}