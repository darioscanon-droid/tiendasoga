# TIENDA SOGA — Plataforma Ambiental, Energía Solar & Seguridad Industrial

Plataforma web corporativa y backoffice administrativo de **TIENDA SOGA (Electromanfer Ltda.)**, construida con **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** y **Supabase (PostgreSQL + Auth + RLS + Storage)**.

---

## 1. Tecnologías Utilizadas

- **Frontend:** Next.js 14.2, React 18, TypeScript 5.6, Tailwind CSS 3.4, Lucide Icons
- **Formularios & Validación:** React Hook Form + Zod (validación dual cliente/servidor)
- **Backend & Base de Datos:** Next.js Route Handlers + Supabase PostgreSQL + Row Level Security (RLS)
- **Autenticación:** Supabase Auth (`/admin/login` con registro, inicio/cierre de sesión y recuperación de contraseña)
- **Almacenamiento:** Supabase Storage (`soga-documents`) + recursos estáticos en `public/`

---

## 2. Requisitos de Instalación

- **Node.js** `>= 20.x`
- **npm** `>= 10.x`
- Cuenta y proyecto en **[Supabase](https://supabase.com)**
- **Git** (para control de versiones y subida a GitHub)

---

## 3. Instalación de Dependencias

```bash
npm install
```

---

## 4. Configuración de Variables de Entorno

Copia el archivo de ejemplo y completa tus credenciales de Supabase:

```bash
cp .env.example .env
```

Variables requeridas en `.env`:

- `NEXT_PUBLIC_APP_URL`: URL base de la aplicación (`http://localhost:3000` en local).
- `NEXT_PUBLIC_SUPABASE_URL`: URL de tu proyecto Supabase.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Clave pública (`anon` / `publishable`) de Supabase.
- `SUPABASE_URL`: URL de tu proyecto Supabase (servidor).
- `SUPABASE_SERVICE_ROLE_KEY`: Clave privada (`service_role` / `secret`) — **solo servidor, nunca en el cliente**.

---

## 5. Conexión y Migraciones en Supabase

1. Abre el **SQL Editor** en tu panel de Supabase (o usa Supabase CLI si está vinculado).
2. Ejecuta la migración inicial ubicada en:
   - `supabase/migrations/20261209000001_initial_schema.sql`
3. Opcionalmente, ejecuta los datos iniciales del catálogo:
   - `supabase/seed.sql`
4. Si usas **Supabase CLI** enlazado a tu proyecto:

```bash
npx supabase link --project-ref <TU_PROJECT_REF>
npx supabase db push
```

La migración crea las tablas `profiles`, `services`, `products`, `leads`, `lead_notes`, el bucket `soga-documents`, índices, triggers de `updated_at`, creación automática de perfil y políticas **RLS** por rol (`admin` / `editor` / `viewer`).

---

## 6. Primer Usuario Administrador

1. Inicia la aplicación y entra a `http://localhost:3000/admin/login`.
2. Haz clic en **Registrar usuario**.
3. El primer usuario registrado en el proyecto recibe automáticamente el rol `admin` para gestionar el panel `/admin` (lectura, actualización de estados, bitácora, exportación CSV y eliminación de solicitudes).

---

## 7. Iniciar la Aplicación Localmente

```bash
npm run dev
```

Abre `http://localhost:3000` en tu navegador (y `http://localhost:3000/admin` para el panel administrativo).

---

## 8. Ejecutar Pruebas

```bash
npm test
```

Verificación de tipos TypeScript:

```bash
npx tsc --noEmit
```

---

## 9. Compilar para Producción

```bash
npm run build
npm run start
```

---

## 10. Subir el Proyecto a GitHub

> Asegúrate de que `.env` esté excluido (ya configurado en `.gitignore`).

```bash
git init
git add .
git commit -m "feat: Tienda SOGA production-ready with Supabase Auth, RLS & CRUD"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/<tu-repositorio>.git
git push -u origin main
```

---

## 11. Despliegue (Vercel / Producción)

1. Importa el repositorio de GitHub en **Vercel**.
2. Configura las mismas variables de `.env.example` en **Project Settings → Environment Variables**.
3. Ejecuta el despliegue (`vercel --prod` o automático desde `main`).
