import { supabase, requireSupabase } from "../lib/supabase";
import { safeDeleteStorageImage } from "./storageService";

function getTableName(type, isPublic = false) {
  if (isPublic) {
    return type === "car" ? "public_cars" : "public_bikes";
  }
  return type === "car" ? "cars" : "bikes";
}

export function generateSlug(brand, name, model, year) {
  const raw = [brand, name, model, year]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return raw || `vehicle-${Date.now()}`;
}

export function normalizeVehicle(row, imageRecords = [], type = "bike") {
  if (!row) return null;

  const sortedRecords = [...imageRecords].sort((a, b) => {
    if (a.is_primary && !b.is_primary) return -1;
    if (!a.is_primary && b.is_primary) return 1;
    return (a.display_order ?? 0) - (b.display_order ?? 0);
  });

  const urls = sortedRecords.map((img) => img.image_url).filter(Boolean);
  const primary =
    sortedRecords.find((img) => img.is_primary)?.image_url ||
    row.primary_image ||
    urls[0] ||
    "";

  const orderedImages = primary
    ? [primary, ...urls.filter((url) => url !== primary)]
    : urls;

  return {
    id: row.id,
    slug: row.slug,
    type,
    name: row.name,
    brand: row.brand,
    model: row.model,
    manufacturingYear: Number(row.manufacture_year),
    manufactureYear: Number(row.manufacture_year),
    registrationYear: row.registration_year ? Number(row.registration_year) : null,
    price: Number(row.price),
    negotiable: Boolean(row.negotiable),
    color: row.color || "",
    kilometersDriven: Number(row.kilometers_driven ?? 0),
    fuelType: row.fuel_type || "Petrol",
    transmission: row.transmission || "Manual",
    engineCapacity: row.engine_capacity || "",
    ownership: row.ownership || "First Owner",
    condition: row.condition || "Good",
    seatingCapacity: type === "car" ? Number(row.seating_capacity ?? 5) : undefined,
    registrationNumber: row.registration_number || "",
    showRegistrationNumber: Boolean(row.show_registration_number),
    description: row.description || "",
    features: Array.isArray(row.features) ? row.features : [],
    availability: row.status || "available",
    status: row.status || "available",
    featured: Boolean(row.featured),
    primaryImage: primary,
    images: orderedImages,
    imageRecords: sortedRecords,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function fetchImagesMap(vehicleType, vehicleIds) {
  if (!supabase || !vehicleIds.length) return {};

  const { data, error } = await supabase
    .from("vehicle_images")
    .select("*")
    .eq("vehicle_type", vehicleType)
    .in("vehicle_id", vehicleIds)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("Failed to fetch vehicle images:", error.message);
    return {};
  }

  return (data || []).reduce((acc, item) => {
    if (!acc[item.vehicle_id]) acc[item.vehicle_id] = [];
    acc[item.vehicle_id].push(item);
    return acc;
  }, {});
}

// ============================================================================
// PUBLIC QUERIES (reads from public_bikes / public_cars views)
// ============================================================================

export async function fetchPublicVehicles(type = "bike") {
  const client = requireSupabase();
  const table = getTableName(type, true);

  const { data, error } = await client
    .from(table)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  const rows = data || [];
  const imagesMap = await fetchImagesMap(
    type,
    rows.map((r) => r.id)
  );

  return rows.map((row) => normalizeVehicle(row, imagesMap[row.id] || [], type));
}

export async function fetchPublicVehicleBySlug(type = "bike", slug) {
  const client = requireSupabase();
  const table = getTableName(type, true);

  const { data, error } = await client
    .from(table)
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  const imagesMap = await fetchImagesMap(type, [data.id]);
  return normalizeVehicle(data, imagesMap[data.id] || [], type);
}

export async function fetchFeaturedVehicles() {
  const client = requireSupabase();

  const [bikesRes, carsRes] = await Promise.all([
    client
      .from("public_bikes")
      .select("*")
      .eq("featured", true)
      .order("created_at", { ascending: false }),
    client
      .from("public_cars")
      .select("*")
      .eq("featured", true)
      .order("created_at", { ascending: false }),
  ]);

  if (bikesRes.error) throw new Error(bikesRes.error.message);
  if (carsRes.error) throw new Error(carsRes.error.message);

  const bikeRows = bikesRes.data || [];
  const carRows = carsRes.data || [];

  const [bikeImgs, carImgs] = await Promise.all([
    fetchImagesMap("bike", bikeRows.map((r) => r.id)),
    fetchImagesMap("car", carRows.map((r) => r.id)),
  ]);

  return {
    bikes: bikeRows.map((r) => normalizeVehicle(r, bikeImgs[r.id] || [], "bike")),
    cars: carRows.map((r) => normalizeVehicle(r, carImgs[r.id] || [], "car")),
  };
}

// ============================================================================
// ADMIN QUERIES & MUTATIONS (reads/writes base bikes & cars tables)
// ============================================================================

export async function fetchAdminVehicles(type = "bike") {
  const client = requireSupabase();
  const table = getTableName(type, false);

  const { data, error } = await client
    .from(table)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  const rows = data || [];
  const imagesMap = await fetchImagesMap(
    type,
    rows.map((r) => r.id)
  );

  return rows.map((row) => normalizeVehicle(row, imagesMap[row.id] || [], type));
}

export async function fetchAdminVehicleById(id, preferredType = null) {
  const client = requireSupabase();
  const typesToTry = preferredType ? [preferredType] : ["bike", "car"];

  for (const type of typesToTry) {
    const table = getTableName(type, false);
    const { data, error } = await client
      .from(table)
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error) throw new Error(error.message);
    if (data) {
      const imagesMap = await fetchImagesMap(type, [data.id]);
      return normalizeVehicle(data, imagesMap[data.id] || [], type);
    }
  }

  return null;
}

export async function fetchDashboardStats() {
  const [bikes, cars] = await Promise.all([
    fetchAdminVehicles("bike"),
    fetchAdminVehicles("car"),
  ]);

  const allVehicles = [...bikes, ...cars].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const availableVehicles = allVehicles.filter((v) => v.status === "available").length;
  const soldVehicles = allVehicles.filter((v) => v.status === "sold").length;

  return {
    totalBikes: bikes.length,
    totalCars: cars.length,
    availableVehicles,
    soldVehicles,
    recentVehicles: allVehicles.slice(0, 6),
  };
}

async function ensureUniqueSlug(type, baseSlug, excludeId = null) {
  const client = requireSupabase();
  const table = getTableName(type, false);

  let candidate = baseSlug;
  let counter = 1;

  while (true) {
    let query = client.from(table).select("id").eq("slug", candidate);
    if (excludeId) {
      query = query.neq("id", excludeId);
    }
    const { data, error } = await query.maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return candidate;
    counter += 1;
    candidate = `${baseSlug}-${counter}`;
  }
}

function buildVehicleDbPayload(type, formData, slug, primaryImage) {
  const payload = {
    slug,
    name: formData.name.trim(),
    brand: formData.brand.trim(),
    model: formData.model.trim(),
    manufacture_year: Number(formData.manufactureYear),
    registration_year: formData.registrationYear ? Number(formData.registrationYear) : null,
    price: Number(formData.price),
    negotiable: Boolean(formData.negotiable),
    color: formData.color?.trim() || null,
    kilometers_driven: Number(formData.kilometersDriven || 0),
    fuel_type: formData.fuelType || "Petrol",
    transmission: formData.transmission || "Manual",
    engine_capacity: formData.engineCapacity?.trim() || null,
    ownership: formData.ownership || "First Owner",
    condition: formData.condition || "Good",
    registration_number: formData.registrationNumber?.trim() || null,
    show_registration_number: Boolean(formData.showRegistrationNumber),
    description: formData.description?.trim() || "",
    features: Array.isArray(formData.features) ? formData.features : [],
    status: formData.status === "sold" ? "sold" : "available",
    featured: Boolean(formData.featured),
    primary_image: primaryImage || null,
  };

  if (type === "car") {
    payload.seating_capacity = Number(formData.seatingCapacity || 5);
  }

  return payload;
}

async function syncVehicleImages(vehicleType, vehicleId, imageItems) {
  const client = requireSupabase();

  const { error: deleteError } = await client
    .from("vehicle_images")
    .delete()
    .eq("vehicle_type", vehicleType)
    .eq("vehicle_id", vehicleId);

  if (deleteError) throw new Error(deleteError.message);

  if (!imageItems || imageItems.length === 0) return;

  const hasPrimary = imageItems.some((img) => img.is_primary);
  const rows = imageItems.map((img, idx) => ({
    vehicle_type: vehicleType,
    vehicle_id: vehicleId,
    image_url: img.image_url,
    storage_path: img.storage_path || null,
    file_name: img.file_name || null,
    file_size: img.file_size || null,
    mime_type: img.mime_type || null,
    is_primary: hasPrimary ? Boolean(img.is_primary) : idx === 0,
    display_order: idx,
  }));

  const { error: insertError } = await client.from("vehicle_images").insert(rows);
  if (insertError) throw new Error(insertError.message);
}

export async function createVehicle(type, formData, imageItems = []) {
  const client = requireSupabase();
  const table = getTableName(type, false);

  const baseSlug =
    formData.slug?.trim() ||
    generateSlug(formData.brand, formData.name, formData.model, formData.manufactureYear);
  const uniqueSlug = await ensureUniqueSlug(type, baseSlug);

  const primaryObj = imageItems.find((img) => img.is_primary) || imageItems[0];
  const payload = buildVehicleDbPayload(type, formData, uniqueSlug, primaryObj?.image_url);

  const { data, error } = await client
    .from(table)
    .insert([payload])
    .select("*")
    .single();

  if (error) throw new Error(error.message);

  await syncVehicleImages(type, data.id, imageItems);

  return normalizeVehicle(data, imageItems, type);
}

export async function updateVehicle(
  id,
  type,
  formData,
  imageItems = [],
  removedStoragePaths = []
) {
  const client = requireSupabase();
  const table = getTableName(type, false);

  const baseSlug =
    formData.slug?.trim() ||
    generateSlug(formData.brand, formData.name, formData.model, formData.manufactureYear);
  const uniqueSlug = await ensureUniqueSlug(type, baseSlug, id);

  const primaryObj = imageItems.find((img) => img.is_primary) || imageItems[0];
  const payload = buildVehicleDbPayload(type, formData, uniqueSlug, primaryObj?.image_url);

  const { data, error } = await client
    .from(table)
    .update(payload)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw new Error(error.message);

  await syncVehicleImages(type, id, imageItems);

  // Clean up removed storage images safely (only after DB rows are updated)
  for (const path of removedStoragePaths) {
    await safeDeleteStorageImage(path);
  }

  return normalizeVehicle(data, imageItems, type);
}

export async function updateVehicleStatus(id, type, status) {
  const client = requireSupabase();
  const table = getTableName(type, false);

  const { data, error } = await client
    .from(table)
    .update({ status: status === "sold" ? "sold" : "available" })
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteVehicle(id, type) {
  const client = requireSupabase();
  const table = getTableName(type, false);

  // 1. Fetch associated images first so we can safely remove unused Storage files
  const { data: imageRows } = await client
    .from("vehicle_images")
    .select("storage_path")
    .eq("vehicle_type", type)
    .eq("vehicle_id", id);

  // 2. Delete vehicle_images rows
  const { error: imgDeleteError } = await client
    .from("vehicle_images")
    .delete()
    .eq("vehicle_type", type)
    .eq("vehicle_id", id);

  if (imgDeleteError) throw new Error(imgDeleteError.message);

  // 3. Delete the vehicle record
  const { error: vehicleDeleteError } = await client
    .from(table)
    .delete()
    .eq("id", id);

  if (vehicleDeleteError) throw new Error(vehicleDeleteError.message);

  // 4. Safely delete unused storage objects (skips demo /images/ paths and shared paths)
  for (const row of imageRows || []) {
    if (row.storage_path) {
      await safeDeleteStorageImage(row.storage_path);
    }
  }
}
