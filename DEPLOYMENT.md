# Guía de Despliegue a Producción: EmpresiaPro

Esta guía detalla los pasos exactos para llevar la arquitectura que hemos construido (Next.js Frontend + ETL Node.js + PostgreSQL) a un entorno de producción escalable, barato y optimizado para SEO.

## Arquitectura de Infraestructura Recomendada

Dado el volumen de datos (cientos de miles de empresas) y la necesidad de páginas estáticas ultrarrápidas (SSR/ISR de Next.js), la arquitectura óptima es:

1. **Frontend (Web):** [Vercel](https://vercel.com) (Gratis/Pro). Es el creador de Next.js y gestiona la caché ISR perimetral (CDN) de forma automática. Vital para el SEO.
2. **Base de Datos (PostgreSQL):** [Supabase](https://supabase.com) o [Neon.tech](https://neon.tech). Ambos ofrecen PostgreSQL serverless con conexión por pooler (PgBouncer) gratuita y extensiones como `pg_trgm` (para el buscador fuzzy).
3. **Backend ETL (Workers / Ingesta):** [Render.com](https://render.com) (Background Worker) o [Railway](https://railway.app). Los procesos que descargan el BOE y las licitaciones no deben correr en Vercel (tienen límite de tiempo de 10s-60s). Necesitas un servidor corriendo en segundo plano o mediante *Cron Jobs*.

---

## FASE 1: Configurar la Base de Datos (Supabase / Neon)

1. Entra en [Supabase](https://supabase.com) o Neon y crea un nuevo proyecto.
2. Ve a la configuración de Base de Datos y copia la cadena de conexión (Connection String / URI).
   * *Ejemplo:* `postgresql://postgres:tu_password@db.tu-proyecto.supabase.co:5432/postgres`
3. En tu ordenador, en la raíz del proyecto `capital` (donde está el `package.json` del ETL y la carpeta `prisma`), crea un archivo `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:tu_password@db.tu-proyecto.supabase.co:5432/postgres?pgbouncer=true"
   DIRECT_URL="postgresql://postgres:tu_password@db.tu-proyecto.supabase.co:5432/postgres"
   ```
4. Aplica el esquema a producción ejecutando en tu terminal:
   ```bash
   npx prisma db push
   # o bien: npx prisma migrate deploy
   ```
   *Esto creará todas las tablas (`companies`, `source_records`, etc.) en la nube.*

---

## FASE 2: Desplegar el Frontend (Next.js) en Vercel

1. Sube todo tu código a un repositorio en **GitHub**, **GitLab** o **Bitbucket**.
2. Entra en [Vercel](https://vercel.com) y haz clic en **"Add New Project"**.
3. Selecciona tu repositorio de GitHub.
4. **Configuración Crucial en Vercel:**
   * **Framework Preset:** Next.js
   * **Root Directory:** Pon `web` (ya que nuestra app Next.js está dentro de la carpeta `web`).
   * **Environment Variables:** Añade la misma `DATABASE_URL` del paso anterior para que la web pueda leer de Supabase.
5. Haz clic en **Deploy**. En 2 minutos tendrás tu web en vivo con una URL SSL gratuita (ej: `empresiapro.vercel.app`).

---

## FASE 3: Conectar la Web a la Base de Datos Real

Actualmente la web tiene "Mock Data" (datos falsos en `page.tsx`). El siguiente paso que debes programar es sustituir los Mocks por llamadas a Prisma en los *Server Components* de Next.js.

*Ejemplo en `web/src/app/empresa/[slug]/page.tsx`:*
```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export default async function EmpresaPage({ params }: { params: { slug: string } }) {
  // 1. Buscar la empresa en la BD por su nombre normalizado
  const company = await prisma.company.findFirst({
    where: { normalizedName: params.slug.replace(/-/g, ' ').toUpperCase() },
    include: { events: true, administrators: true }
  });

  if (!company) return notFound();

  // 2. Pasar 'company' a los componentes visuales <CompanyHero /> y <CompanyTimeline />
  return <CompanyProfilePage company={company} />;
}
```

---

## FASE 4: Desplegar y Automatizar el ETL (Ingesta de Datos)

Tus scripts extractores (`test-borme.ts`, `test-placsp.ts`) necesitan ejecutarse todos los días para mantener la web actualizada.

### Opción A: Usar Render (Recomendado)
1. En [Render.com](https://render.com), crea un nuevo **"Cron Job"**.
2. Conéctalo a tu repositorio de GitHub.
3. **Build Command:** `npm install && npx prisma generate`
4. **Command:** `npm run test:borme` (O el script maestro que orqueste todos).
5. **Schedule:** `0 2 * * *` (Esto significa: Ejecutar todos los días a las 02:00 AM).
6. **Environment Variables:** Añade la `DATABASE_URL`.

### Opción B: Usar GitHub Actions (Gratis total)
Puedes configurar un archivo YAML en `.github/workflows/etl.yml` para que GitHub ejecute tus scripts automáticamente gratis:

```yaml
name: ETL Daily Ingestion
on:
  schedule:
    - cron: '0 3 * * *' # Todos los días a las 3 AM
jobs:
  run-etl:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm install
      - run: npx prisma generate
      - run: npm run test:borme
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
```

---

## FASE 5: Configurar AdSense y SEO Final

1. **Sitemap XML Dinámico:** Next.js permite crear un `sitemap.ts` que lea de Prisma y escupa las URLs de las 50.000 empresas más importantes. Es vital subir esto a **Google Search Console**.
2. **Alta en AdSense:**
   * Ve a Google AdSense y añade la URL final de tu dominio (ej: `empresiapro.com`).
   * Añade el `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>` en el `app/layout.tsx` dentro de la etiqueta `<head>`.
   * Sustituye el componente `<AdSensePlaceholder />` que te he creado por el componente real de Google (`<ins class="adsbygoogle"...>`).

---

### Resumen del Flujo de Trabajo a partir de hoy:
1. Repasa los conectores ETL para que en lugar de hacer solo `console.log`, hagan `prisma.sourceRecord.create(...)`.
2. Sube a GitHub.
3. Configura Supabase (BD) y Vercel (Web).
4. Activa el Cron Job para que el BOE y las licitaciones se descarguen automáticamente cada madrugada.
