# Web de Shalom Support (shalomsupport.org)

Eleventy 3 + panel de edición Decap + Netlify. Es el mismo esquema que la web de Carey, con algunas mejoras (ver abajo).

## Estructura

```
eleventy.config.js        Configuración (SIN punto delante: se sube aunque no se vean los archivos ocultos)
netlify.toml              Build de Netlify, cabeceras y redirección de /index.php
package.json              Dependencias (Eleventy y markdown-it)
src/
  pages/                  Una página por archivo .md (los textos van en el bloque de arriba, entre ---)
    index.md              Home
    the-body.md  the-soul.md  the-spirit.md
    support-the-mission.md  apply-for-support.md  contact-us.md
    apply-for-support.md  Página de elección: dos tarjetas que llevan a cada beca
    kadima-scholarship.md Beca Kadima, con elegibilidad y formulario Jotform
    grants.md             Beca Good Shepherd (Brian Connor), con su formulario Jotform
    thank-you.md          Página a la que llevan los formularios al enviarse
    404.md
  _data/site.json         Nombre, menú, pie, email de contacto
  _data/branches.json     Las tres tarjetas Body / Soul / Spirit (salen al pie de casi todas las páginas)
  _includes/layouts/      Plantillas (base, home, page)
  _includes/partials/     Cabecera, pie, tarjetas, bloques de contenido y formularios
  assets/css/styles.css   Estilos (colores y tipografías de la web original)
  assets/img/             Fotos ya optimizadas (máx. 1.200 px; pasan de 8,6 MB a 2,4 MB)
  admin/                  Panel de edición Decap (https://shalomsupport.org/admin/)
```

## Comprobar el build (igual que Netlify)

```
npm ci && npx @11ty/eleventy
```

Debe terminar sin errores y generar la carpeta `_site`.

## Cómo se edita cada página

Cada página interior tiene:
- **banner superior:** foto, título y subtítulo;
- **texto de introducción** destacado;
- **lista de bloques de contenido.** Cada bloque tiene fondo blanco o azul marino, y puede llevar título, texto, foto al lado, galería, texto tras la galería, vídeos de YouTube y botón.

Todo se puede cambiar desde el panel sin tocar código.

## Caché de estilos
La hoja de estilos se enlaza con `?v=` + un número que cambia en cada despliegue (`src/_data/build.js`). Así los navegadores no se quedan con una versión antigua, aunque `netlify.toml` guarde `/assets/*` en caché 7 días.

## Formularios

| Página | Formulario | Cómo funciona |
|---|---|---|
| Contact Us | contact | Netlify Forms: cada envío llega por email y queda en Netlify > Forms |
| Support The Mission | donation | Netlify Forms. **Pendiente de Bob:** dejarlo así o poner un botón de donación real (PayPal, Zeffy...) |
| Kadima Scholarship (`/kadima-scholarship/`) | Jotform (HIPAA) — *Kadima Scholarship Application* (`263465644321356`) | Incrustado con el script oficial de Jotform. Los datos y documentos se quedan en Jotform |
| Good Shepherd Grant (`/grants/`) | Jotform (HIPAA) — *Good Shepherd Grant Application* (`263466044068359`) | Igual |

Al publicar en Netlify hay que activar los avisos por email: Site configuration > Forms > Form notifications > Email, al correo de Bob.

## Pasos para publicar (cuando Bob confirme las cuentas)

1. Repositorio **público** `shalom-support/website` (organización de GitHub creada con shalomsupport.web@gmail.com). Subir el contenido del zip, **sin** `node_modules` ni `_site`.
2. En Netlify (cuenta de Shalom): Add new site > Import from GitHub > elegir el repositorio. El build ya viene configurado en `netlify.toml`.
3. El repositorio ya está puesto en `src/admin/config.yml`: `shalom-support/website`.
4. Login del panel con GitHub (OAuth, como en la web de Carey):
   - En GitHub, Settings > Developer settings > OAuth Apps > New. La callback URL es `https://api.netlify.com/auth/done`.
   - En Netlify, Site configuration > Access & security > OAuth > Install provider > GitHub, con el Client ID y el Secret.
5. Revisar en la dirección provisional `xxx.netlify.app` y, cuando Bob dé el visto bueno, cambiar el dominio.

## Diseño (versión 3, 21/11/2026)
Es una mezcla de las dos variantes A y B del lienzo de diseño, con el logo rediseñado (`Logo/Rediseno`).

- **Logo:** está en `src/assets/img/logo/`:
  - horizontal en la cabecera (76 px de alto en ordenador, 56 px en móvil);
  - horizontal en blanco en el pie;
  - vertical junto a la misión;
  - la paloma sola encima de las tarjetas de las tres ramas.
- **Iconos:** `favicon.svg`, `favicon-32.png` y `apple-touch-icon-180.png` en la raíz de la web.
- **Home:**
  - foto con esquinas redondeadas, titular "Wholeness for body, soul & spirit" y dos botones (de la variante B);
  - franja azul con la palabra שָׁלוֹם (de la variante A);
  - misión con el logo vertical y las tres ramas en tarjetas blancas sobre fondo niebla;
  - olas que bajan al pie azul.
- **Tipografías:** Frank Ruhl Libre (títulos) y Assistant (texto), alojadas en `src/assets/fonts`, sin Google Fonts.
- **Colores:**

  | Nombre | Hex | Uso |
  |---|---|---|
  | Mar profundo | `#0f2a3d` | Títulos, franja שָׁלוֹם, pie |
  | Verde agua | `#2b7f89` | Enlaces, botones, "SUPPORT" |
  | Ola clara | `#7fbfc2` | Segunda ola |
  | Agua clara | `#cfeced` | Olas, texto sobre fondo oscuro |
  | Niebla | `#f1f6f6` | Fondo de la misión y de las tarjetas |
  | Oliva | `#7d8b4e` | Detalles (subrayados, página activa) |

- **Todo se edita en el panel:**
  - el titular y los botones de la home;
  - la palabra hebrea;
  - los logos (en Site settings);
  - el fondo de cada bloque: blanco, niebla o azul.

## Cambios respecto a la web original

- Quitado el crédito "Web Design by Further Design Group".
- Los formularios de contacto y de donaciones ahora **sí envían** (antes no llegaban a ningún sitio).
- Botones y pie con texto azul marino en vez de blanco: se leen mejor y cumplen contraste de accesibilidad.
- Vídeos de YouTube en modo "nocookie" y con carga diferida, para que la web cargue más rápido.
- Fotos optimizadas y con descripción para lectores de pantalla.
- Cada página mantiene el título y la descripción de Google (SEO) que tenía.
- Texto de elegibilidad de Bob (23/10) añadido encima del formulario de becas.
- Erratas corregidas en The Spirit: "Though partnering" → "Through partnering" y "struggling manage" → "struggling to manage".
- La página Body se titula "The Body", igual que The Soul y The Spirit.
- "Soul" usa siempre el subtítulo "Nurturing the Mind & Meeting Core Needs". En la home ponía solo "Meeting Core Needs".


## Cambios 17/12/2026
- Foto del Pastor Brian Nichols Connor en /grants/ (`src/assets/img/brian-connor.jpg`, enviada por Bob el 14/12).
- Nuevo estilo de imagen "Portrait" en los bloques de contenido: foto vertical pequeña con pie de foto. En el panel: *Image shape* = Portrait e *Image caption*.
- Donaciones con **Zeffy** en Support The Mission (sustituye al formulario de donación de Netlify, que no permitía pagar). Campaña: https://www.zeffy.com/en-US/donation-form/donate-to-make-a-difference-5892. El enlace se cambia en el panel (*Zeffy donation page link*). Parcial: `src/_includes/partials/form-zeffy.njk`.
