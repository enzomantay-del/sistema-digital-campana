# Fichas en campo (secretaría)

Formularios **A4** para imprimir y completar en persona con secretaría o administración. Los datos coinciden con lo que se carga en el panel de Cercalud (lugar y profesional).

## Archivos

| Archivo | Uso |
|---------|-----|
| `cercalud-ficha-lugar-campo.docx` | Un establecimiento por hoja (datos, horario, cobertura, servicios, estudios). |
| `cercalud-ficha-profesional-campo.docx` | Un profesional por hoja (matrícula, especialidades, contacto, hasta 2 sedes con horario y obras). |

## Regenerar los Word

Si cambian campos del panel, actualizá el script y volvé a generar:

```bash
cd donde-atenderse
python3 scripts/generar-fichas-campo.py
```

Requiere `python-docx` (`pip install python-docx`).

## Sugerencia de visita

1. Llegá con la **ficha de lugar** y una pila de **fichas de profesional** (una por médico o varias en blanco).
2. Pedí listado de staff + horarios de cartel; completá en conjunto con secretaría.
3. Sacá fotos de profesionales en el momento o coordiná envío por WhatsApp.
4. Al volver, cargá primero el **lugar**, luego profesionales vinculados a ese centro.