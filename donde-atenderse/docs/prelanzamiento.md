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
| Público sin sesión | Pantalla *Próximamente, Cercalud* y botones **Ingresar a mi ficha** / **Cómo sumarme** |
| Profesional con cuenta | `/entrar` → panel **Mi ficha** (igual que antes) |
| Admin / secretaría con sesión | **Todo el sitio** (para revisar y cargar; la cookie de sesión omite el cartel) |

Rutas públicas bloqueadas sin sesión: buscador, fichas, farmacia de turno, etc. Los logos en `public/` (`cercalud.png`, `marca-*.png`) siguen cargándose para la pantalla de próximamente.

## 3. Abrir el directorio al público

Cuando quieras mostrar el sitio completo:

1. En Netlify, **borrá** `CERCALUD_EN_CONSTRUCCION` o poné `0`.
2. Redeploy con caché limpia.

No hace falta tocar código.

## Tips

- Compartí con profesionales: `https://www.cercalud.com.ar/entrar` o el link de la landing.
- Con `CERCALUD_EN_CONSTRUCCION=1`, `robots.txt` pide a Google que no indexe hasta el lanzamiento.