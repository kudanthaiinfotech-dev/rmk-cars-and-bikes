-- ============================================================================
-- RMK Cars & Bikes - Supabase Database Schema, RLS Policies, Storage & Seed
-- Run this script in the Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)
-- ============================================================================

-- 1. Extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Admin Users Table (controls who is authorized to access the Admin Dashboard)
CREATE TABLE IF NOT EXISTS public.admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'admin',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper function to check if current authenticated user is an authorized admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE id = auth.uid()
  );
$$;

-- 3. Bikes Table
CREATE TABLE IF NOT EXISTS public.bikes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  manufacture_year INTEGER NOT NULL CHECK (manufacture_year >= 1980 AND manufacture_year <= 2100),
  registration_year INTEGER CHECK (registration_year IS NULL OR (registration_year >= 1980 AND registration_year <= 2100)),
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  negotiable BOOLEAN NOT NULL DEFAULT TRUE,
  color TEXT,
  kilometers_driven INTEGER NOT NULL DEFAULT 0 CHECK (kilometers_driven >= 0),
  fuel_type TEXT NOT NULL DEFAULT 'Petrol',
  transmission TEXT NOT NULL DEFAULT 'Manual',
  engine_capacity TEXT,
  ownership TEXT NOT NULL DEFAULT 'First Owner',
  condition TEXT NOT NULL DEFAULT 'Good',
  registration_number TEXT,
  show_registration_number BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT,
  features TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'sold')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  primary_image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Cars Table
CREATE TABLE IF NOT EXISTS public.cars (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  manufacture_year INTEGER NOT NULL CHECK (manufacture_year >= 1980 AND manufacture_year <= 2100),
  registration_year INTEGER CHECK (registration_year IS NULL OR (registration_year >= 1980 AND registration_year <= 2100)),
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),
  negotiable BOOLEAN NOT NULL DEFAULT TRUE,
  color TEXT,
  kilometers_driven INTEGER NOT NULL DEFAULT 0 CHECK (kilometers_driven >= 0),
  fuel_type TEXT NOT NULL DEFAULT 'Petrol',
  transmission TEXT NOT NULL DEFAULT 'Manual',
  engine_capacity TEXT,
  ownership TEXT NOT NULL DEFAULT 'First Owner',
  condition TEXT NOT NULL DEFAULT 'Good',
  seating_capacity INTEGER NOT NULL DEFAULT 5 CHECK (seating_capacity >= 2 AND seating_capacity <= 12),
  registration_number TEXT,
  show_registration_number BOOLEAN NOT NULL DEFAULT FALSE,
  description TEXT,
  features TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'sold')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  primary_image TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Vehicle Images Table (supports multiple ordered images for bikes and cars)
CREATE TABLE IF NOT EXISTS public.vehicle_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('bike', 'car')),
  vehicle_id UUID NOT NULL,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  file_name TEXT,
  file_size INTEGER,
  mime_type TEXT,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_vehicle_images_lookup
  ON public.vehicle_images (vehicle_type, vehicle_id, display_order);

CREATE INDEX IF NOT EXISTS idx_bikes_status_created
  ON public.bikes (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_cars_status_created
  ON public.cars (status, created_at DESC);

-- 6. Automatic updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_bikes_updated_at ON public.bikes;
CREATE TRIGGER trg_bikes_updated_at
  BEFORE UPDATE ON public.bikes
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_cars_updated_at ON public.cars;
CREATE TRIGGER trg_cars_updated_at
  BEFORE UPDATE ON public.cars
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 7. Public Views (hides private registration_number unless show_registration_number = true)
CREATE OR REPLACE VIEW public.public_bikes AS
SELECT
  id,
  slug,
  name,
  brand,
  model,
  manufacture_year,
  registration_year,
  price,
  negotiable,
  color,
  kilometers_driven,
  fuel_type,
  transmission,
  engine_capacity,
  ownership,
  condition,
  CASE WHEN show_registration_number THEN registration_number ELSE NULL END AS registration_number,
  show_registration_number,
  description,
  features,
  status,
  featured,
  primary_image,
  created_at,
  updated_at
FROM public.bikes;

CREATE OR REPLACE VIEW public.public_cars AS
SELECT
  id,
  slug,
  name,
  brand,
  model,
  manufacture_year,
  registration_year,
  price,
  negotiable,
  color,
  kilometers_driven,
  fuel_type,
  transmission,
  engine_capacity,
  ownership,
  condition,
  seating_capacity,
  CASE WHEN show_registration_number THEN registration_number ELSE NULL END AS registration_number,
  show_registration_number,
  description,
  features,
  status,
  featured,
  primary_image,
  created_at,
  updated_at
FROM public.cars;

GRANT SELECT ON public.public_bikes TO anon, authenticated;
GRANT SELECT ON public.public_cars TO anon, authenticated;

-- 8. Row Level Security (RLS) & Role Grants
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

GRANT SELECT ON public.admin_users TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.bikes TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cars TO authenticated;
GRANT SELECT ON public.vehicle_images TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.vehicle_images TO authenticated;

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bikes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehicle_images ENABLE ROW LEVEL SECURITY;

-- Admin Users Policies
DROP POLICY IF EXISTS "Admins can read own profile" ON public.admin_users;
CREATE POLICY "Admins can read own profile"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Bikes Policies (only admins access base table directly; public reads via public_bikes view)
DROP POLICY IF EXISTS "Admins can select bikes" ON public.bikes;
CREATE POLICY "Admins can select bikes"
  ON public.bikes
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert bikes" ON public.bikes;
CREATE POLICY "Admins can insert bikes"
  ON public.bikes
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update bikes" ON public.bikes;
CREATE POLICY "Admins can update bikes"
  ON public.bikes
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete bikes" ON public.bikes;
CREATE POLICY "Admins can delete bikes"
  ON public.bikes
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- Cars Policies (only admins access base table directly; public reads via public_cars view)
DROP POLICY IF EXISTS "Admins can select cars" ON public.cars;
CREATE POLICY "Admins can select cars"
  ON public.cars
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert cars" ON public.cars;
CREATE POLICY "Admins can insert cars"
  ON public.cars
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update cars" ON public.cars;
CREATE POLICY "Admins can update cars"
  ON public.cars
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete cars" ON public.cars;
CREATE POLICY "Admins can delete cars"
  ON public.cars
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- Vehicle Images Policies
DROP POLICY IF EXISTS "Public can read vehicle images" ON public.vehicle_images;
CREATE POLICY "Public can read vehicle images"
  ON public.vehicle_images
  FOR SELECT
  TO anon, authenticated
  USING (TRUE);

DROP POLICY IF EXISTS "Admins can insert vehicle images" ON public.vehicle_images;
CREATE POLICY "Admins can insert vehicle images"
  ON public.vehicle_images
  FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update vehicle images" ON public.vehicle_images;
CREATE POLICY "Admins can update vehicle images"
  ON public.vehicle_images
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete vehicle images" ON public.vehicle_images;
CREATE POLICY "Admins can delete vehicle images"
  ON public.vehicle_images
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 9. Supabase Storage Bucket & Policies for Vehicle Images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'vehicle-images',
  'vehicle-images',
  TRUE,
  5242880,
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = TRUE,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

DROP POLICY IF EXISTS "Public read access for vehicle-images" ON storage.objects;
CREATE POLICY "Public read access for vehicle-images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'vehicle-images');

DROP POLICY IF EXISTS "Admin upload access for vehicle-images" ON storage.objects;
CREATE POLICY "Admin upload access for vehicle-images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'vehicle-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admin update access for vehicle-images" ON storage.objects;
CREATE POLICY "Admin update access for vehicle-images"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'vehicle-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admin delete access for vehicle-images" ON storage.objects;
CREATE POLICY "Admin delete access for vehicle-images"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'vehicle-images' AND public.is_admin());
