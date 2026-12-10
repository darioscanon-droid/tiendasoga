# Documentación del Backend — TIENDA SOGA

## 1. Arquitectura del Backend
- **Framework:** Next.js 14.2 (App Router, Route Handlers en `app/api/**`) + TypeScript.
- **Base de Datos / Auth / Storage:** Supabase PostgreSQL + Supabase Auth + Supabase Storage.
- **Módulos Independientes (`lib/backend/`):**
  - `lib/supabase.ts` — Cliente servidor (`service_role`) y `verifyAdminRequest`.
  - `lib/supabase-browser.ts` — Cliente navegador (`anon` / `publishable`).
  - `lib/backend/auth.ts` — Validación de roles (`admin`, `editor`, `client`, `viewer`) en servidor y `logActivity`.
  - `lib/backend/http.ts` — Respuestas JSON consistentes (`ok`, `created`, `fail`) y paginación.
  - `lib/backend/quotations.ts` — Cálculo definitivo en servidor de subtotales, descuentos, IVA y totales, más generación de `COT-YYYY-XXXX`.
  - `lib/backend/storage.ts` — Validación MIME (`jpg`, `png`, `webp`, `pdf`), tamaño máximo (5 MB) y carga/eliminación en buckets `soga-media` y `soga-documents`.
  - `lib/schemas/backend.ts` — Validación Zod en servidor para todos los módulos.

## 2. Base de Datos y Migraciones SQL
1. `supabase/migrations/20261209000001_initial_schema.sql`: `profiles`, `services`, `products`, `leads`, `lead_notes`, bucket `soga-documents`.
2. `supabase/migrations/20261210000002_full_backend_schema.sql`: `categories`, `product_images`, `customers`, `quotations`, `quotation_items`, `contact_messages`, `site_settings`, `activity_logs`, extensión de `products` (`category_id`, `sku`, `stock`, `is_featured`, `metadata`), rol `client` en `profiles` y bucket `soga-media`.

### Cómo ejecutar las migraciones en Supabase
1. Abre **SQL Editor** en el panel de tu proyecto Supabase (o usa `npx supabase db push`).
2. Ejecuta primero `20261209000001_initial_schema.sql` (si no se ha ejecutado) y luego `20261210000002_full_backend_schema.sql`.
3. Opcionalmente ejecuta `supabase/seed.sql`.

## 3. Políticas RLS y Roles
- **`admin`**: Acceso total (incluyendo `site_settings`, `activity_logs`, gestión de roles en `profiles` y eliminación física).
- **`editor`**: Gestión de `products`, `categories`, `services`, `customers`, `quotations`, `contact_messages`, `leads` y carga de medios.
- **`client`**: Lectura únicamente de su propio registro en `customers`, sus `quotations` y `quotation_items`.
- **`anon` / público**: Lectura de catálogo activo (`products`, `categories`, `product_images`, `services`, `site_settings` públicos) e inserción en `leads` y `contact_messages` con `privacy_accepted = true`.

## 4. Endpoints Implementados
- `GET /api/health` — Salud de Auth y PostgreSQL.
- `POST /api/auth/register` — Registro seguro (primer usuario `admin`, siguientes `viewer`).
- `GET, PATCH /api/auth/users` — Gestión de usuarios y permisos (solo `admin`).
- `GET, POST /api/categories` | `PATCH /api/categories/[id]`
- `GET, POST /api/products` | `GET, PATCH, DELETE /api/products/[id]`
- `GET, POST /api/services` | `PATCH /api/services/[id]`
- `GET, POST /api/customers` | `GET, PATCH /api/customers/[id]`
- `GET, POST /api/quotations` | `GET, PATCH /api/quotations/[id]`
- `GET, POST /api/contact` | `PATCH /api/contact/[id]`
- `GET, POST /api/leads` | `PATCH, DELETE /api/leads/[id]`
- `POST /api/storage/upload` | `DELETE /api/storage/delete`
- `GET, PATCH /api/settings` | `GET /api/activity-logs`

## 5. Variables de Entorno (Vercel & Local)
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (o `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (o `SUPABASE_SECRET_KEY`) — **solo servidor, nunca exponer al cliente**.

## 6. Pruebas y Despliegue (GitHub + Vercel)
1. Verificar tipos y build:
   ```bash
   npx tsc --noEmit
   npm run build
   ```
2. Verificar conexión en vivo tras levantar `npm run dev` o en Preview de Vercel:
   - `GET /api/health` → `authConnected: true`, `databaseReady: true`.
3. Subir la rama `feature/backend-supabase` a GitHub, abrir Pull Request hacia `main`, validar en el **Preview** de Vercel y luego hacer merge a `main`.
