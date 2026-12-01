# Turnero de farmacias

Las **farmacias** se publican como lugares (`kind: farmacia`). Los **turnos** los carga Cercalud desde la planilla, no en la ficha del lugar.

## Formato de importación

En **Administración → Turnero de farmacias**, CSV o TXT con separador `;`, coma o tab:

```
localidad; nombre de farmacia; inicio; fin; fuente
Jardín América; Farmacia Libertad; 22/11/2025 08:00; 23/11/2025 08:00; Turnero municipal
```

- **Inicio / fin:** con hora (`22/11/2025 08:00`, `2025-11-22 08:00` o ISO con zona).
- El nombre debe coincidir con una farmacia **ya publicada** en esa localidad.
- En **Farmacia de turno** solo se muestra la farmacia mientras `ahora` está entre inicio y fin (hora de Misiones, habitualmente **08:00 a 08:00** del día siguiente).

## Jardín América — nombres del calendario

Nombres del turnero municipal y cómo deben figurar en Cercalud (el importador hace coincidencia flexible):

| Turnero (calendario) | Nombre sugerido en la ficha |
|----------------------|-----------------------------|
| SAN MATTEO | Farmacia San Matteo |
| ARGUS II | Farmacia Argus II |
| ALMEYER | Farmacia Almeyer |
| CENTRO | Farmacia Centro |
| SAN BENITO | Farmacia San Benito |
| JARDIN | Farmacia Jardín |
| LIBERTAD | Farmacia Libertad |
| SOLEMAR | Farmacia Solemar |

## Jardín América — noviembre 2026

Planilla en `data/turnero-jardin-america-2026-11.txt` (30 turnos, turno habitual **08:00 a 08:00** del día siguiente).

## Jardín América — diciembre 2026

A partir del Word **TUNERO JARDIN diciembre2026** (comisión de farmacias). Listo para importar:

- `data/turnero-jardin-america-2026-12.txt` (**31 turnos**, 1/dic/2026 08:00 → 1/ene/2027 08:00 en el último día).

El calendario de enero 2027 en el Word (01/01 Solemar, etc.) se cargará con el turnero de enero cuando lo tengas.

**Cómo cargarlo:** Administración → **Turnero de farmacias** → subí el `.txt` o pegá el contenido → Importar. Si alguna fila figura en “sin coincidencia”, revisá que la farmacia esté **publicada** en Jardín América y que el nombre contenga la palabra del turnero (ej. “Centro” en “Farmacia Centro”). No importes dos veces el mismo mes sin borrar turnos viejos (cada importación **suma** filas).