# Horizonte Propiedades — plantilla de sitio inmobiliario

Plantilla de sitio web para inmobiliarias, pensada para poder revenderse a
distintos clientes del rubro cambiando solo contenido y variables de tema
(sin tocar la lógica de la aplicación).

**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4.

## Estado actual

- ✅ Sitio público: Home, listado de propiedades (filtros + orden +
  paginación), detalle de propiedad (galería con lightbox, características,
  mapa, WhatsApp, formulario de consulta), Nosotros, Contacto y 404
  personalizada.
- ⏳ Backend y panel de administración (`/admin`): pendientes para una
  próxima etapa. Por ahora esta es una versión **100% front-end, sin base
  de datos**, pensada para poder deployar en Vercel sin ninguna
  configuración extra (no requiere `DATABASE_URL` ni ningún servicio
  externo).

Todo el contenido (propiedades, testimonios, datos de contacto) vive en
archivos estáticos en [src/data](src/data) — ver la sección
"Personalizar para un nuevo cliente" más abajo. El formulario de consulta
valida los datos y muestra un mensaje de éxito, pero todavía no persiste
nada (no hay backend); es el próximo paso natural cuando se retome esa
etapa.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación

```bash
npm install
```

## Variables de entorno

Copiá `.env.example` a `.env` y ajustá los valores:

```bash
cp .env.example .env
```

| Variable               | Descripción                                                     |
| ----------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`  | URL pública del sitio, usada para generar el sitemap y OG tags. |

## Correr en local

```bash
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm run start
```

## Deploy en Vercel

Al no depender de ninguna base de datos, el deploy es directo:

1. Subir el repo a GitHub (o el proveedor que uses) y conectarlo en Vercel.
2. En "Environment Variables" de Vercel, configurar `NEXT_PUBLIC_SITE_URL`
   con el dominio final (por ejemplo `https://tusitio.vercel.app`).
3. Deploy — no hace falta ninguna otra variable ni servicio externo.

## Personalizar para un nuevo cliente

1. **Color de marca y datos de contacto**: todo se administra desde
   [src/data/site-config.ts](src/data/site-config.ts) (nombre del sitio,
   color de acento, teléfono, WhatsApp, redes, textos de hero y "Nosotros").
   El color de acento (`accentColor`) se inyecta como variable CSS
   (`--accent`) en [src/app/layout.tsx](src/app/layout.tsx), así que
   cambiar un solo campo retematiza todo el sitio.
2. **Tipografía**: se define una única vez en
   [src/app/layout.tsx](src/app/layout.tsx) vía `next/font` (Inter por
   defecto).
3. **Propiedades**: editar el array en
   [src/data/properties.ts](src/data/properties.ts). Cada propiedad
   especifica sus propios datos (tipo, operación, precio, ubicación,
   características) y una cantidad de imágenes (`imageCount`) que se
   completan automáticamente con fotos curadas de Unsplash — reemplazá esas
   URLs por fotos reales cuando estén disponibles.
4. **Testimonios**: [src/data/testimonials.ts](src/data/testimonials.ts).
5. **Mapa**: [src/components/properties/PropertyMap.tsx](src/components/properties/PropertyMap.tsx)
   usa un placeholder sin API key (con link a Google Maps) para que la
   plantilla funcione sin credenciales. Para un mapa interactivo real,
   reemplazar por la Google Maps Embed API (requiere API key) o
   `react-leaflet`, manteniendo las mismas props (`lat`, `lng`, `address`).

## Próxima etapa: backend y panel admin

Cuando se retome esa parte, la idea es reintroducir Prisma + una base
Postgres (Vercel Postgres, Neon, Supabase, etc.) detrás de las mismas
funciones que hoy leen de `src/data` (`src/lib/properties.ts`,
`src/lib/site-config.ts`), de manera que las páginas y componentes no
tengan que cambiar. El formulario de consulta
([src/lib/actions.ts](src/lib/actions.ts)) ya está preparado con la misma
lógica de validación; solo falta agregar la persistencia real.

## Estructura del proyecto

```
src/
  app/
    (public)/         Sitio público (Home, propiedades, nosotros, contacto)
    sitemap.ts         Sitemap dinámico
    robots.ts          robots.txt
  data/               Contenido del sitio (propiedades, testimonios, config)
  components/
    ui/               Primitivos (Button, Container, Badge)
    layout/           Header, Footer, navegación
    home/             Secciones de la home
    properties/       Listado, filtros, galería, mapa, tarjetas
    shared/           WhatsApp, formulario de consulta, animaciones
  lib/                Acceso a datos, utilidades, validaciones
  types/              Tipos compartidos (Property, SiteConfig, etc.)
```
