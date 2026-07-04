# Horizonte Propiedades — plantilla de sitio inmobiliario

Plantilla de sitio web para inmobiliarias, pensada para poder revenderse a
distintos clientes del rubro cambiando solo contenido y variables de tema
(sin tocar la lógica de la aplicación).

**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Prisma
(SQLite en desarrollo, migrable a PostgreSQL en producción).

## Estado actual

- ✅ Sitio público: Home, listado de propiedades (filtros + orden +
  paginación), detalle de propiedad (galería con lightbox, características,
  mapa, WhatsApp, formulario de consulta), Nosotros, Contacto y 404
  personalizada.
- ⏳ Panel de administración (`/admin`): pendiente para una próxima etapa.
  El modelo de datos ya está preparado (usuarios, leads, configuración del
  sitio), pero todavía no hay UI ni login para administrarlo.

Mientras tanto, el contenido del sitio (propiedades, testimonios, datos de
contacto) se administra editando [prisma/seed.ts](prisma/seed.ts) y
volviendo a correr el seed.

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

| Variable                | Descripción                                                          |
| ------------------------ | --------------------------------------------------------------------- |
| `DATABASE_URL`           | Conexión de Prisma. En desarrollo: `file:./dev.db` (SQLite).          |
| `NEXT_PUBLIC_SITE_URL`   | URL pública del sitio, usada para generar el sitemap y OG tags.       |

## Base de datos y datos de ejemplo

Aplicar las migraciones y generar el cliente de Prisma:

```bash
npx prisma migrate dev
```

Cargar datos de ejemplo (15 propiedades variadas, testimonios y la
configuración del sitio):

```bash
npm run db:seed
```

Podés inspeccionar la base con Prisma Studio:

```bash
npx prisma studio
```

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

## Personalizar para un nuevo cliente

1. **Color de marca y nombre del sitio**: se administran desde la tabla
   `SiteConfig` (ver el registro por defecto en `DEFAULT_SITE_CONFIG` en
   [src/lib/site-config.ts](src/lib/site-config.ts)). El color de acento
   (`accentColor`) se inyecta como variable CSS (`--accent`) en
   [src/app/layout.tsx](src/app/layout.tsx), así que cambiar un solo campo
   retematiza todo el sitio.
2. **Tipografía**: se define una única vez en
   [src/app/layout.tsx](src/app/layout.tsx) vía `next/font` (Inter por
   defecto).
3. **Propiedades y contenido de ejemplo**: editar
   [prisma/seed.ts](prisma/seed.ts) y volver a correr `npm run db:seed`.
4. **Mapa**: [src/components/properties/PropertyMap.tsx](src/components/properties/PropertyMap.tsx)
   usa un placeholder sin API key (con link a Google Maps) para que la
   plantilla funcione sin credenciales. Para un mapa interactivo real,
   reemplazar por la Google Maps Embed API (requiere API key) o
   `react-leaflet`, manteniendo las mismas props (`lat`, `lng`, `address`).

## Migrar a PostgreSQL en producción

El `schema.prisma` usa SQLite por defecto para desarrollo rápido sin
infraestructura. Para producción:

1. Cambiar el `provider` del datasource en
   [prisma/schema.prisma](prisma/schema.prisma) de `sqlite` a `postgresql`.
2. Apuntar `DATABASE_URL` a la base de PostgreSQL.
3. Correr `npx prisma migrate deploy`.

## Estructura del proyecto

```
prisma/
  schema.prisma       Modelo de datos (Property, Lead, SiteConfig, etc.)
  seed.ts             Datos de ejemplo
src/
  app/
    (public)/         Sitio público (Home, propiedades, nosotros, contacto)
    sitemap.ts         Sitemap dinámico
    robots.ts          robots.txt
  components/
    ui/               Primitivos (Button, Container, Badge)
    layout/           Header, Footer, navegación
    home/             Secciones de la home
    properties/       Listado, filtros, galería, mapa, tarjetas
    shared/           WhatsApp, formulario de consulta, animaciones
  lib/                Acceso a datos (Prisma), utilidades, validaciones
```
