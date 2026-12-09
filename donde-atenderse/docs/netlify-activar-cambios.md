# Producción automática (cambios visibles en la web)

## Flujo habitual (después del PR #5 y del workflow de auto-merge)

1. El agente (o vos) abre un **PR** de una rama `cursor/...-77b7` hacia **`main`**.
2. Netlify corre el **Deploy Preview** y los checks.
3. Si los checks pasan, GitHub Actions **mergea solo** el PR en `main` (workflow `.github/workflows/auto-merge-cursor-prs.yml`).
4. Netlify publica **Production** desde `main` en unos minutos (`cercalud.netlify.app`).

**Requisito en Netlify:** Production branch = **`main`** (ver paso 1 abajo). Sin eso, el auto-merge no actualiza la URL pública.

Cada deploy lleva una **estampa de commit** en las imágenes de vista previa (`?v=…`), para que WhatsApp y el CDN no muestren carteles viejos indefinidamente. Al editar una ficha, `updatedAt` también cambia esa versión.

---

# Activar en producción los cambios ya mergeados en `main`

Si el sitio en Netlify sigue mostrando el diseño viejo, casi siempre es **configuración de deploy** o **créditos**, no CSS.

## Lo que suele fallar (comprobar en la pantalla Deploys)

En la caja superior del sitio **cercalud** podés leer:

- **Published … `@faa9f65`** u otro commit viejo → producción no se actualizó.
- **Deploys from `cursor/...` are published automatically** → la rama de producción está **mal** (tiene que ser `main`).
- En la lista, **Production: Skipped** / *Skipped due to account credit usage exceeded* → **no se publicó** a `cercalud.netlify.app` (solo puede existir Deploy Preview #1).

Los **Deploy Preview** se ven bien cuando abrís el enlace del deploy; **cercalud.netlify.app** solo cambia cuando hay un **Production** publicado.

---

## Paso 1 — Rama de producción (obligatorio)

**Site configuration → Build & deploy → Continuous deployment → Production branch**

1. Cambiar de `cursor/donde-atenderse-77b7` (o cualquier `cursor/...`) a **`main`**.
2. Guardar.

Sin esto, los merges a `main` **nunca** van a producción automáticamente.

## Paso 2 — Base directory

Raíz del repo con `netlify.toml` que define `base = "donde-atenderse"`, **o** en la UI: **Base directory = `donde-atenderse`**.

## Paso 3 — Créditos (plan Pro)

**Usage & billing** → confirmar que hay créditos disponibles este ciclo.

Si **Production** sigue en **Skipped** por créditos, no hay forma de actualizar la URL principal hasta que Netlify pueda correr ese build.

## Paso 4 — Un deploy de producción en verde

**Deploys → Trigger deploy → Clear cache and deploy site**

En la lista debe aparecer algo como:

- **Production: main @…** → **Published** (o al menos deploy exitoso, no **Skipped**).

Si solo ves **Deploy Preview #1** en verde y **Production: Skipped**, la web pública no cambió.

## Paso 5 — Publicar si hace falta

En un deploy verde de **main**:

- Menú **⋮** → **Publish deploy** (si la URL principal no se actualizó sola).

## Paso 6 — Probar

Abrí **solo** `https://cercalud.netlify.app` (incógnito).

En la cabecera de Deploys debería decir **Published `main`@…** con un commit reciente (p. ej. merge del PR #3).

En una ficha pública deberías ver:

- Menú móvil **corredizo** (scroll horizontal).
- Insignia junto al título (mismo tamaño que el botón circular).
- **Compartir en WhatsApp** al **final** de la ficha.