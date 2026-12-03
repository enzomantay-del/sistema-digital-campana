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

El último commit útil en `main` debe incluir los cambios de UI (menú corredizo, compartir al pie, PR #3).

## 3b. Si el deploy nuevo se ve en Netlify pero NO en `cercalud.netlify.app`

Eso significa que abriste la **URL de un deploy concreto**, no la **producción** del sitio.

1. **Deploys** → buscá el deploy verde del commit más reciente de `main`.
2. Tocá el deploy → **Open production deploy** o confirmá que dice **Published to production**.
3. Si el deploy es verde pero la URL principal sigue vieja: menú **⋮** en ese deploy → **Publish deploy** (pasar ese build a producción).
4. **Deploys → Trigger deploy → Clear cache and deploy site** (por las dudas).
5. Probá `https://cercalud.netlify.app` en incógnito otra vez.

No sirve comparar con `https://algo-random--cercalud.netlify.app` del listado: esa URL siempre muestra solo ese build; la marca del sitio es `https://cercalud.netlify.app`.

## 4. Comprobar que ya está publicado

Abrí una ficha en `https://cercalud.netlify.app` y mirá el HTML (o “ver código fuente”):

- **Viejo:** menú móvil con `overflow-x-auto`, columna con `min-w-[280px]` visible en móvil.
- **Nuevo:** menú con `grid-cols-2`, publicidad lateral con `hidden lg:block`.

En el celular: recarga forzada o pestaña de incógnito.

## 5. Créditos

Sin créditos Netlify **no publica** builds nuevos; tras pasar a Pro, hace falta al menos un deploy manual si no se disparó solo por el push.