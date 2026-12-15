# RMK Cars & Bikes – Supabase & Admin Dashboard Setup Guide

This guide explains how to configure Supabase, create the database tables and storage bucket, add your Admin user, and deploy the website.

---

## 1. Create a Supabase Project

1. Sign in to [Supabase](https://supabase.com) and create a new project (e.g., `rmk-cars-and-bikes`).
2. Wait for the database to finish provisioning.
3. Go to **Project Settings → API** and copy:
   - **Project URL** (`VITE_SUPABASE_URL`)
   - **publishable key** (`VITE_SUPABASE_PUBLISHABLE_KEY`)
   > **Important:** Never use or expose the `service_role` key in frontend code or `.env`.

---

## 2. Configure Environment Variables

1. Copy `.env.example` to `.env` in the project root (`rmk/.env`):
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```
2. `.env` is already listed in `.gitignore` so credentials will not be committed to GitHub.

---

## 3. Run the Database Schema & Seed Script

1. Open your Supabase Dashboard → **SQL Editor → New Query**.
2. Copy the entire contents of `supabase/schema.sql` and paste it into the SQL Editor.
3. Click **Run**.

This script automatically creates:
- `public.admin_users` table and `public.is_admin()` helper function
- `public.bikes` and `public.cars` tables with `updated_at` triggers
- `public.vehicle_images` table for ordered multi-image galleries
- `public.public_bikes` and `public.public_cars` views (which keep `registration_number` private unless `show_registration_number = TRUE`)
- Row Level Security (RLS) policies restricting writes & admin reads to authorized admins only
- `vehicle-images` Storage bucket (5 MB limit, JPG/JPEG/PNG/WEBP) with public read and admin-only upload/delete policies
- Initial seed data migrating all existing demo bikes and cars (preserving their slugs and `/images/...` demo photos)

---

## 4. Create Your Admin Account

Only users listed in `public.admin_users` can log into `/admin/dashboard` or modify vehicles.

1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create new user**.
2. Enter the admin email and a strong password, and check **Auto Confirm User**.
3. Copy the newly created user's **UUID** (`id`).
4. Open **SQL Editor** and run:
   ```sql
   INSERT INTO public.admin_users (id, email, full_name, role)
   VALUES (
     'PASTE-USER-UUID-HERE',
     'admin@rmkcarsandbikes.com',
     'RMK Admin',
     'admin'
   );
   ```

---

## 5. Local Development & Testing

```bash
npm install
npm run dev
```

- Public website: `http://localhost:5173/`
- Admin Login: `http://localhost:5173/admin/login`
- Admin Dashboard: `http://localhost:5173/admin/dashboard`

---

## 6. Deploying to Vercel

1. Push your repository to GitHub (ensure `.env` is not committed).
2. In Vercel Project Settings → **Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
3. Trigger a redeploy. `vercel.json` already handles SPA routing for `/admin/*` and `/bikes/*` / `/cars/*`.
