import Link from "next/link";
import { redirect } from "next/navigation";
import { EditorProfesional } from "@/components/EditorProfesional";
import { AvisoFotosHosting } from "@/components/AvisoFotosHosting";
import { requiereAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { catalogoObras } from "@/lib/search";

export default async function NuevoProfesionalAdmin() {
  await requiereAdmin();

  const [lugares, obras, borradorVacio] = await Promise.all([
    prisma.place.findMany({
      where: { published: true, kind: { not: "farmacia" } },
      select: { id: true, name: true, locality: true, kind: true, whatsapp: true, phone: true },
      orderBy: [{ locality: "asc" }, { name: "asc" }],
    }),
    catalogoObras(),
    prisma.professional.create({
      data: { fullName: "", published: false, reviewed: false },
    }),
  ]);

  if (!borradorVacio) redirect("/panel/admin");

  return (
    <div className="panel-admin mx-auto grid w-full max-w-5xl gap-6">
      <section className="grid gap-3 rounded-2xl border border-line bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/panel/admin" className="font-semibold text-link">
            Volver al panel
          </Link>
          <span className="text-sm text-muted">Nueva ficha · sin publicar hasta que la revises</span>
        </div>
        <p className="text-sm text-muted">
          Completá nombre, foto y al menos una sede; la matrícula podés dejarla para después, pero la ficha no se publica
          en la web hasta tenerla. Si el profesional ya existe, buscalo en{" "}
          <Link href="/panel/admin#profesionales" className="font-semibold text-link">
            Profesionales
          </Link>{" "}
          y editá su ficha en lugar de crear otra.
        </p>
      </section>
      <AvisoFotosHosting />
      <EditorProfesional
        modoAdmin
        professionalId={borradorVacio.id}
        obras={obras}
        lugares={lugares}
        revisada={false}
        publicada={false}
        inicial={{
          fullName: "",
          license: "",
          area: "cuerpo",
          specialty: "",
          specialties: [],
          subespecialidades: [],
          photoUrl: "",
          whatsapp: "",
          phone: "",
          agendaWhatsapp: "",
          agendaPhone: "",
          price: "",
          priceUpdatedAt: null,
          obras: [],
          otraObra: "",
          horarios: [],
        }}
      />
    </div>
  );
}