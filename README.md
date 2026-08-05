# Asset Registry

A production-ready asset management system built with Next.js 15 (App
Router), React 19, TypeScript, Tailwind CSS, and Supabase. Log, search,
and maintain a registry of your organization's physical assets —
computers, printers, networking gear, furniture, electronics, vehicles,
and more — behind email/password authentication.

## Tech stack

- **Frontend:** Next.js 15 (App Router, Server Components + Server Actions),
  React 19, TypeScript (strict), Tailwind CSS, React Hook Form + Zod,
  Radix UI, Lucide icons, sonner toasts
- **Backend:** Supabase (Postgres), Supabase Auth, Row Level Security

## This project is already connected

This copy of the project is wired to a live Supabase project ("Asset
System", ref `xlmwtnpohgrkqfhkfstk`, `eu-west-1`):

- `supabase/schema.sql` has already been applied — the `assets` table,
  indexes, `updated_at` trigger, and RLS policies all exist.
- `.env.local` is already filled in with the project's real URL and
  anon key, so `npm install && npm run dev` should work immediately.

One setting I couldn't check or change for you (no API for it): whether
**Confirm email** is on or off for this project. Check
**Authentication → Providers → Email** in the dashboard before you rely
on sign-up — see step 4 below for what each setting means.

If you'd rather point this at your **own** Supabase project instead,
follow steps 1–3 below with a fresh project.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Once provisioned, open **Project Settings → API** and copy:
   - **Project URL**
   - **anon public** key

## 2. Run the schema

1. In the Supabase dashboard, open **SQL Editor**.
2. Paste the contents of [`supabase/schema.sql`](./supabase/schema.sql)
   and run it. It creates the `assets` table, indexes, an `updated_at`
   trigger, and Row Level Security policies scoped to authenticated
   users. The script is idempotent — safe to re-run.

## 3. Configure environment variables

```bash
cp .env.local.example .env.local
```

Fill in the two values from step 1:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

## 4. Email confirmation

By default, new Supabase projects require users to confirm their email
before they can sign in. To toggle this:

- Go to **Authentication → Providers → Email** in the Supabase dashboard.
- Turn **Confirm email** on or off depending on whether you want new
  sign-ups to verify their address before their first sign-in.
- If confirmation is **on**, the sign-up page shows a "check your inbox"
  message after registering. If it's **off**, sign-up logs the user in
  immediately.

## 5. Install and run

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` — you'll be redirected to `/login`. Use
the **Sign up** link to create your first account.

## 6. Production build

```bash
npm run build
npm start
```

## Project structure

```
app/
  (auth)/          # /login, /signup — centered card layout
  (app)/           # dashboard + /assets — sidebar/topbar shell, auth-guarded
components/
  ui/              # Button, Input, Select, Dialog, AlertDialog, etc.
  assets/          # AssetForm, AssetTable, view/delete dialogs, empty state
  dashboard/       # StatCards, RecentActivity
  layout/          # Sidebar, Topbar, AppShell
  auth/            # LoginForm, SignupForm
lib/
  actions/         # Server Actions: assets.ts (CRUD), auth.ts
  validations/     # Shared Zod schemas
  supabase.ts / supabase-server.ts
supabase/schema.sql
middleware.ts       # refreshes the Supabase session on every request
```

## Notes on multi-tenancy

This version has no per-organization scoping — any authenticated user
has full read/write access to every asset. The natural next step for
real multi-tenancy is to add an `organization_id` column to `assets`
and rewrite the RLS policies in `schema.sql` to filter on it. See the
comment at the bottom of that file for a starting point.

## Design system

The UI uses a custom "tagged registry" visual identity rather than a
generic admin template: a deep ink/charcoal neutral palette with a
brass/amber accent, Space Grotesk for headings, Inter for body text,
and IBM Plex Mono for serial numbers and category tags. Category badges
and serial number chips use a scalloped, punched-hole left edge to
evoke a physical inventory tag. Full dark mode is supported via a
class-based Tailwind theme, persisted to `localStorage`.
