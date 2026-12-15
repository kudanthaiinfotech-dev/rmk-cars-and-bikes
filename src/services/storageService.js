import imageCompression from "browser-image-compression";
import { requireSupabase } from "../lib/supabase";

export const VEHICLE_IMAGES_BUCKET = "vehicle-images";
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];
export const MAX_IMAGE_SIZE_BYTES = 15 * 1024 * 1024; // 15MB pre-compression limit

export const IMAGE_COMPRESSION_OPTIONS = {
  maxSizeMB: 0.25, // 250 KB
  maxWidthOrHeight: 1600,
  fileType: "image/webp",
  useWebWorker: true,
  preserveExif: true,
  initialQuality: 0.8,
};

export function formatFileSize(bytes) {
  if (typeof bytes !== "number" || Number.isNaN(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: "No file selected." };
  }

  const mime = (file.type || "").toLowerCase();
  const ext = file.name?.split(".").pop()?.toLowerCase();
  const validExt = ["jpg", "jpeg", "png", "webp"].includes(ext);

  if (!ALLOWED_IMAGE_TYPES.includes(mime) && !validExt) {
    return {
      valid: false,
      error: `Unsupported file format "${file.name}". Please upload JPG, JPEG, PNG, or WEBP images.`,
    };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: `"${file.name}" exceeds the 15 MB pre-upload limit.`,
    };
  }

  return { valid: true, error: null };
}

export async function compressVehicleImage(file, onProgress) {
  const validation = validateImageFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const originalSize = file.size;

  try {
    const compressedBlob = await imageCompression(file, {
      ...IMAGE_COMPRESSION_OPTIONS,
      onProgress: (pct) => {
        if (onProgress) onProgress(Math.min(100, Math.max(0, Math.round(pct))));
      },
    });

    if (!compressedBlob || compressedBlob.size === 0) {
      throw new Error("Compressed image output is empty.");
    }

    const baseName = file.name.replace(/\.[^/.]+$/, "") || "vehicle";
    const webpFileName = `${baseName}.webp`;
    const compressedFile = new File([compressedBlob], webpFileName, {
      type: "image/webp",
      lastModified: Date.now(),
    });

    const compressedSize = compressedFile.size;
    const savedPercent =
      originalSize > 0
        ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))
        : 0;

    return {
      compressedFile,
      originalSize,
      compressedSize,
      savedPercent,
    };
  } catch (err) {
    const msg = err?.message || "";
    if (/memory|allocation|out of memory|canvas/i.test(msg)) {
      throw new Error(
        `Could not compress "${file.name}" due to browser memory limits. Try a smaller image.`,
        { cause: err }
      );
    }
    throw new Error(
      `Image compression failed for "${file.name}": ${msg || "Unexpected error"}`,
      { cause: err }
    );
  }
}

export async function uploadVehicleImage(file, vehicleType, vehicleFolderId, onProgress) {
  const supabase = requireSupabase();

  const report = (stage, progress) => {
    if (onProgress) onProgress({ stage, progress });
  };

  report("compressing", 5);

  const { compressedFile, originalSize, compressedSize, savedPercent } =
    await compressVehicleImage(file, (pct) => {
      report("compressing", Math.round(pct * 0.55));
    });

  const safeBase = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .slice(0, 40);
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const folder = vehicleType === "car" ? "cars" : "bikes";
  const storagePath = `${folder}/${vehicleFolderId}/${safeBase || "vehicle"}-${uniqueSuffix}.webp`;

  report("uploading", 70);

  const { error: uploadError } = await supabase.storage
    .from(VEHICLE_IMAGES_BUCKET)
    .upload(storagePath, compressedFile, {
      cacheControl: "3600",
      upsert: false,
      contentType: "image/webp",
    });

  if (uploadError) {
    throw new Error(uploadError.message || "Failed to upload image to storage.");
  }

  report("uploading", 92);

  const {
    data: { publicUrl },
  } = supabase.storage.from(VEHICLE_IMAGES_BUCKET).getPublicUrl(storagePath);

  report("uploading", 100);

  return {
    image_url: publicUrl,
    storage_path: storagePath,
    file_name: compressedFile.name,
    file_size: compressedSize,
    original_size: originalSize,
    saved_percent: savedPercent,
    mime_type: "image/webp",
  };
}

/**
 * Safely deletes an image from Supabase Storage ONLY if:
 * 1. It has a storage_path (i.e. it is NOT a static demo /images/... asset).
 * 2. No other vehicle_images record references the same storage_path.
 */
export async function safeDeleteStorageImage(storagePath) {
  if (!storagePath || storagePath.startsWith("/images/")) {
    return;
  }

  const supabase = requireSupabase();

  const { count, error: countError } = await supabase
    .from("vehicle_images")
    .select("id", { count: "exact", head: true })
    .eq("storage_path", storagePath);

  if (countError) {
    console.warn("Could not verify image references before storage delete:", countError.message);
    return;
  }

  if ((count ?? 0) > 0) {
    return;
  }

  const { error: removeError } = await supabase.storage
    .from(VEHICLE_IMAGES_BUCKET)
    .remove([storagePath]);

  if (removeError) {
    console.warn("Failed to remove unused image from storage:", removeError.message);
  }
}
