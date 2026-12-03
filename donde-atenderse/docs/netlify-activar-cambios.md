# Activar en producción los cambios ya mergeados en `main`

Si el sitio en Netlify sigue mostrando el diseño viejo en el celular, casi siempre es **deploy**, no CSS.

## 1. Rama de producción

**Site configuration → Build & deploy → Continuous deployment → Production branch**

Debe ser **`main`**, no una rama de trabajo (`cursor/...`).

## 2. Base directory

Raíz del repo con `netlify.toml` que define `base = "donde-atenderse"`, **o** en la UI: **Base directory = `donde-atenderse`**.

## 3. Disparar build (plan con créditos activos)

**Deploys → Trigger deploy → Deploy project**  
(o **Clear cache and deploy site** si ya hay un build reciente).

El último commit útil en `main` incluye el responsive de fichas (PR #2).

## 4. Comprobar que ya está publicado

Abrí una ficha en `https://cercalud.netlify.app` y mirá el HTML (o “ver código fuente”):

- **Viejo:** menú móvil con `overflow-x-auto`, columna con `min-w-[280px]` visible en móvil.
- **Nuevo:** menú con `grid-cols-2`, publicidad lateral con `hidden lg:block`.

En el celular: recarga forzada o pestaña de incógnito.

## 5. Créditos

Sin créditos Netlify **no publica** builds nuevos; tras pasar a Pro, hace falta al menos un deploy manual si no se disparó solo por el push.