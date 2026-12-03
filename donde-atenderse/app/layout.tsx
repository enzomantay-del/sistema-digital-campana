import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { Nunito } from "next/font/google";
import { Encabezado } from "@/components/Encabezado";
import { Pie } from "@/components/Pie";
import { mostrarDatosEjemplo, urlSitioPublico } from "@/lib/config";
import { prisma } from "@/lib/prisma";
import "./globals.css";

const hayEjemploPublicado = unstable_cache(
  async () => prisma.professional.count({ where: { example: true, published: true } }),
  ["cercalud-ejemplo-publicado"],
  { revalidate: 300 },
);

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  metadataBase: new URL(urlSitioPublico()),
  title: "Cercalud",
  applicationName: "Cercalud",
  description:
    "Profesionales, consultorios, hospitales, sanatorios, laboratorios e imágenes y farmacia de turno en el corredor de Jardín América.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  let ejemplo = false;
  if (mostrarDatosEjemplo()) {
    try {
      ejemplo = (await hayEjemploPublicado()) > 0;
    } catch {
      ejemplo = false;
    }
  }
  return (
    <html lang="es">
      <body className={`${nunito.variable} font-sans antialiased`}>
        <Encabezado ejemplo={ejemplo} />
        <main className="mx-auto min-h-[70vh] w-full min-w-0 max-w-page px-3 py-5 sm:px-4 sm:py-8">{children}</main>
        <Pie ejemplo={ejemplo} />
      </body>
    </html>
  );
}
