# Dominio oficial + pantalla «en construcción»

Sirve para compartir **`www.cercalud.com.ar`** con profesionales (ingreso y fichas) sin mostrar todavía el buscador ni las fichas públicas.

## 1. Conectar el dominio

Seguí [dominio-cercalud.md](./dominio-cercalud.md) (NIC → Cloudflare → Netlify o Cursor).

En **Netlify** → *Site configuration* → *Domain management* → agregá `www.cercalud.com.ar` y redirigí el apex `cercalud.com.ar` al www.

Variable de entorno en Netlify (y redeploy):

| Variable | Valor |
|----------|--------|
| `CERCALUD_SITE_URL` | `https://www.cercalud.com.ar` |

## 2. Activar modo prelanzamiento

| Variable | Valor |
|----------|--------|
| `CERCALUD_EN_CONSTRUCCION` | `1` |

**Clear cache and deploy site** en Netlify.

### Qué ve cada uno

| Visitante | Qué ve |
|-----------|--------|
| Público sin sesión en la home | Pantalla *Próximamente, Cercalud* y botones **Ingresar a mi ficha** / **Cómo sumarme** |
| Quien abre un **link de ficha** (WhatsApp, etc.) | La ficha publicada del profesional o lugar (vista previa con cartel) |
| Profesional con cuenta | `/entrar` → panel **Mi ficha** (igual que antes) |
| Admin / secretaría con sesión | **Todo el sitio** (para revisar y cargar; la cookie de sesión omite el cartel) |

Rutas públicas bloqueadas sin sesión: inicio, buscador, farmacia de turno, etc.

**Excepción — compartir fichas:** con el link directo sí se abre la ficha publicada (`/profesional/…`, `/lugar/…` y listados del lugar). Sirve para mandar por WhatsApp al profesional la vista previa (foto en el cartel) y que vea cómo quedó cargada, sin abrir todo el directorio.

## WhatsApp institucional

El número por defecto en código es **3743482827**. En producción conviene fijarlo en Netlify con `CERCALUD_CONTACTO_WHATSAPP=3743482827` (sin espacios) y redeploy, para no depender solo del valor por defecto del repo.

## 3. Abrir el directorio al público

Cuando quieras mostrar el sitio completo:

1. En Netlify, **borrá** `CERCALUD_EN_CONSTRUCCION` o poné `0`.
2. Redeploy con caché limpia.

No hace falta tocar código.

## Tips

- Compartí con profesionales: `https://www.cercalud.com.ar/entrar` o el link de la landing.
- Con `CERCALUD_EN_CONSTRUCCION=1`, `robots.txt` pide a Google que no indexe hasta el lanzamiento.

## Si los logos no se ven (caché)

Los logos de la pantalla «Próximamente» se sirven desde `/_next/static/` (no desde `/cercalud.png` en la raíz). Si antes del arreglo probaste la web en incógnito, el navegador o **Cloudflare** pudo guardar en caché una respuesta incorrecta para `/cercalud.png` (redirect al HTML de próximamente).

1. Confirmá en Netlify que el último deploy de **production** incluye el commit de `main` con el fix de logos.
2. En **Cloudflare** (si el dominio pasa por proxy naranja): **Caching** → **Purge Everything**.
3. Volvé a probar en una ventana de incógnito en `https://www.cercalud.com.ar`.