#!/usr/bin/env python3
"""Genera fichas A4 (.docx) para recolección en centros de salud."""

from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Cm, Pt

OUT_DIR = Path(__file__).resolve().parents[1] / "docs" / "carga-campo"

LOCALIDADES = [
    "Santo Pipó",
    "Hipólito Yrigoyen",
    "Jardín América",
    "Ruiz de Montoya",
    "Capioví",
    "Puerto Rico",
    "Otra: _______________________",
]

TIPOS_LUGAR = [
    "Hospital",
    "Sanatorio",
    "Policonsultorio",
    "CAPS (atención primaria)",
    "Consultorio particular",
    "Centro de imágenes",
    "Laboratorio",
    "Farmacia",
]

OBRAS_FRECUENTES = [
    "Particular",
    "IPS",
    "PAMI",
    "OSDE",
    "Swiss Medical",
    "Galeno",
    "Medicus",
    "Jerárquicos Salud",
    "OSECAC",
    "Ospaña",
    "Sancor Salud",
    "Prevención Salud",
    "Otra obra: _______________________",
]

ESPECIALIDADES_FRECUENTES = [
    "Clínica médica",
    "Pediatría",
    "Ginecología",
    "Cardiología",
    "Traumatología",
    "Dermatología",
    "Oftalmología",
    "Odontología",
    "Psicología",
    "Psiquiatría",
    "Kinesiología",
    "Fonoaudiología",
    "Nutrición",
    "Medicina laboral",
    "Otra: _______________________",
]

SERVICIOS_INSTITUCIONALES = [
    "Guardia / emergencias",
    "Internación",
    "Laboratorio en el lugar",
    "Diagnóstico por imágenes en el lugar",
    "Vacunatorio",
    "Trabajo social",
    "Adicción",
    "Programa salud del adolescente",
    "Farmacia interna",
]


def configurar_a4(doc: Document) -> None:
    section = doc.sections[0]
    section.page_height = Cm(29.7)
    section.page_width = Cm(21)
    section.top_margin = Cm(1.8)
    section.bottom_margin = Cm(1.5)
    section.left_margin = Cm(2)
    section.right_margin = Cm(2)


def titulo(doc: Document, texto: str, subtitulo: str | None = None) -> None:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(texto)
    run.bold = True
    run.font.size = Pt(16)
    if subtitulo:
        p2 = doc.add_paragraph(subtitulo)
        p2.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for r in p2.runs:
            r.font.size = Pt(10)
            r.italic = True


def seccion(doc: Document, texto: str) -> None:
    p = doc.add_paragraph()
    run = p.add_run(texto)
    run.bold = True
    run.font.size = Pt(11)
    p.paragraph_format.space_before = Pt(10)
    p.paragraph_format.space_after = Pt(4)


def linea(doc: Document, etiqueta: str, ancho: int = 1) -> None:
    p = doc.add_paragraph(f"{etiqueta} " + "_" * ancho)
    p.paragraph_format.space_after = Pt(2)
    for r in p.runs:
        r.font.size = Pt(10)


def opciones(doc: Document, items: list[str], por_fila: int = 2) -> None:
    fila: list[str] = []
    for i, item in enumerate(items):
        fila.append(f"☐ {item}")
        if len(fila) >= por_fila or i == len(items) - 1:
            p = doc.add_paragraph("    ".join(fila))
            for r in p.runs:
                r.font.size = Pt(9)
            p.paragraph_format.space_after = Pt(1)
            fila = []


def dias_semana(doc: Document, prefijo: str = "") -> None:
    p = doc.add_paragraph(
        f"{prefijo}Días:  ☐ Lun   ☐ Mar   ☐ Mié   ☐ Jue   ☐ Vie   ☐ Sáb   ☐ Dom   ☐ Guardia 24 h"
    )
    for r in p.runs:
        r.font.size = Pt(9)


def turnos_horas(doc: Document) -> None:
    doc.add_paragraph(
        "Turnos:  Mañana de ______ a ______    Tarde de ______ a ______    Noche de ______ a ______"
    ).runs[0].font.size = Pt(9)
    doc.add_paragraph("Notas de horario (feriados, sólo con turno, etc.): " + "_" * 60).runs[0].font.size = Pt(
        9
    )


def pie_carga(doc: Document) -> None:
    seccion(doc, "Quién completó este formulario")
    linea(doc, "Nombre y cargo (secretaría / administración):", 45)
    linea(doc, "Teléfono o WhatsApp de contacto:", 40)
    linea(doc, "Fecha:", 20)
    linea(doc, "Firma:", 35)
    p = doc.add_paragraph(
        "Entregá este formulario al equipo Cercalud o escanealo. Los datos se cargan en cercalud.com.ar."
    )
    p.runs[0].font.size = Pt(8)
    p.runs[0].italic = True


def generar_lugar() -> Path:
    doc = Document()
    configurar_a4(doc)
    titulo(
        doc,
        "Cercalud — Ficha de lugar (centro de salud)",
        "Completar en secretaría · Una ficha por establecimiento",
    )

    seccion(doc, "1. Datos del establecimiento")
    linea(doc, "Nombre del lugar (como debe verse en la web):", 50)
    doc.add_paragraph("Tipo de lugar (marcá uno):").runs[0].font.size = Pt(10)
    opciones(doc, TIPOS_LUGAR, 2)
    doc.add_paragraph("Localidad:").runs[0].font.size = Pt(10)
    opciones(doc, LOCALIDADES, 2)
    linea(doc, "Dirección (calle y número):", 55)

    seccion(doc, "2. Contacto del lugar (recepción / admisión)")
    linea(doc, "WhatsApp (con código de área, sin 0 ni 15):", 40)
    linea(doc, "Teléfono fijo:", 40)
    doc.add_paragraph("(Si hay varios números, escribilos en la línea de notas abajo.)").runs[0].font.size = Pt(
        8
    )
    linea(doc, "Notas de contacto:", 55)

    seccion(doc, "3. Horario general del lugar (cartel de entrada / recepción)")
    dias_semana(doc)
    turnos_horas(doc)

    seccion(doc, "4. Cobertura y obras sociales del centro")
    doc.add_paragraph("Marcá cómo funciona este centro:").runs[0].font.size = Pt(10)
    opciones(
        doc,
        [
            "Sistema público de salud (atención gratuita; sin obras sociales ni particular)",
            "Obras sociales del lugar (listado único del centro)",
            "Mixto (listado del lugar + puede variar por profesional)",
            "Cada profesional carga sus obras (consultorios)",
        ],
        1,
    )
    doc.add_paragraph("Si aplica listado de obras sociales, marcá las que atiende el centro:").runs[0].font.size = (
        Pt(9)
    )
    opciones(doc, OBRAS_FRECUENTES, 2)

    seccion(doc, "5. Servicios del lugar (marcá los que ofrece el centro)")
    doc.add_paragraph(
        "Consultorios frecuentes (especialidades con médicos en el lugar):"
    ).runs[0].font.size = Pt(9)
    opciones(doc, ESPECIALIDADES_FRECUENTES, 2)
    doc.add_paragraph("Servicios / programas del centro:").runs[0].font.size = Pt(9)
    opciones(doc, SERVICIOS_INSTITUCIONALES, 2)
    doc.add_paragraph("Estudios de diagnóstico en el lugar (TC, eco, lab, etc.):").runs[0].font.size = Pt(9)
    opciones(
        doc,
        [
            "Ecografía",
            "Radiografía",
            "Tomografía (TC)",
            "Resonancia (RMN)",
            "Laboratorio",
            "Electrocardiograma",
            "Otros: _______________________",
        ],
        2,
    )

    seccion(doc, "6. Estudios con nombre propio (si el centro publica preparación y turnos)")
    tabla = doc.add_table(rows=4, cols=3)
    tabla.style = "Table Grid"
    hdr = tabla.rows[0].cells
    hdr[0].text = "Nombre del estudio"
    hdr[1].text = "Preparación del paciente"
    hdr[2].text = "Turno / orden de llegada"
    for row in tabla.rows[1:]:
        for cell in row.cells:
            cell.text = " "

    seccion(doc, "7. Logo")
    doc.add_paragraph(
        "☐ Adjuntamos logo en USB / WhatsApp   ☐ No tenemos logo   ☐ Usar iniciales del nombre"
    ).runs[0].font.size = Pt(9)

    pie_carga(doc)
    path = OUT_DIR / "cercalud-ficha-lugar-campo.docx"
    doc.save(path)
    return path


def bloque_sede(doc: Document, numero: int) -> None:
    seccion(doc, f"Sede {numero} — Centro donde atiende")
    linea(doc, "Nombre del centro (hospital, consultorio, CAPS, etc.):", 45)
    linea(doc, "Localidad:", 35)
    dias_semana(doc, "En esta sede — ")
    turnos_horas(doc)
    doc.add_paragraph("Obras sociales que atiende EN ESTA SEDE (marcá todas las que corresponda):").runs[
        0
    ].font.size = Pt(9)
    opciones(doc, OBRAS_FRECUENTES, 2)
    doc.add_paragraph("☐ Solo particular en esta sede").runs[0].font.size = Pt(9)


def generar_profesional() -> Path:
    doc = Document()
    configurar_a4(doc)
    titulo(
        doc,
        "Cercalud — Ficha de profesional",
        "Completar con el/la profesional o secretaría · Una ficha por persona",
    )

    seccion(doc, "1. Identificación")
    linea(doc, "Apellido y nombre (como debe figurar en la web):", 45)
    linea(doc, "Matrícula profesional (número):", 30)
    doc.add_paragraph("Área:").runs[0].font.size = Pt(10)
    opciones(doc, ["Salud del cuerpo", "Salud mental", "Odontológica"], 3)

    seccion(doc, "2. Especialidades")
    doc.add_paragraph("Marcá todas las que correspondan (mínimo una):").runs[0].font.size = Pt(9)
    opciones(doc, ESPECIALIDADES_FRECUENTES, 2)
    linea(doc, "Enfoque / subespecialidad (ej. cardiología pediátrica):", 40)

    seccion(doc, "3. Contacto")
    linea(doc, "WhatsApp del profesional (consultas):", 35)
    linea(doc, "Teléfono:", 35)
    linea(doc, "WhatsApp SOLO para sacar turno (si es distinto):", 35)
    linea(doc, "Teléfono para turnos:", 35)
    linea(doc, "Honorarios / precio consulta particular (opcional):", 35)

    seccion(doc, "4. Foto")
    doc.add_paragraph(
        "☐ Entregamos foto en este momento (JPG/PNG)   ☐ La enviaremos por WhatsApp después\n"
        "La foto debe ser rostro visible, fondo claro, sin logo ajeno."
    ).runs[0].font.size = Pt(9)

    bloque_sede(doc, 1)
    bloque_sede(doc, 2)
    doc.add_paragraph("Si atiende en más sedes, fotocopiá la sección «Sede» o pedí otra ficha.")

    seccion(doc, "5. Observaciones")
    for _ in range(3):
        doc.add_paragraph("_" * 90).runs[0].font.size = Pt(10)

    pie_carga(doc)
    path = OUT_DIR / "cercalud-ficha-profesional-campo.docx"
    doc.save(path)
    return path


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    lugar = generar_lugar()
    profesional = generar_profesional()
    print(lugar)
    print(profesional)


if __name__ == "__main__":
    main()