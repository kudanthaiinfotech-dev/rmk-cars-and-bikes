import { useEffect, useRef, useState } from "react";
import {
  Upload,
  Star,
  Trash2,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  Image as ImageIcon,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  uploadVehicleImage,
  validateImageFile,
  formatFileSize,
} from "../../services/storageService";

const MAX_PHOTOS_PER_VEHICLE = 5;

const ImageManager = ({
  vehicleType = "bike",
  vehicleFolderId,
  images = [],
  onChange,
  onTrackRemovedPath,
  onUploadingChange,
}) => {
  const fileInputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const [replaceIndex, setReplaceIndex] = useState(null);
  const [uploadingFiles, setUploadingFiles] = useState([]);
  const [uploadError, setUploadError] = useState("");

  const isUploading = uploadingFiles.length > 0;
  const remainingSlots = Math.max(0, MAX_PHOTOS_PER_VEHICLE - images.length);

  useEffect(() => {
    if (onUploadingChange) {
      onUploadingChange(isUploading);
    }
  }, [isUploading, onUploadingChange]);

  const handleFilesSelected = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    setUploadError("");

    if (remainingSlots === 0) {
      setUploadError(
        `Maximum ${MAX_PHOTOS_PER_VEHICLE} photos allowed per vehicle. Remove or replace an existing photo first.`
      );
      return;
    }

    let filesToProcess = files;
    if (files.length > remainingSlots) {
      filesToProcess = files.slice(0, remainingSlots);
      setUploadError(
        `Maximum ${MAX_PHOTOS_PER_VEHICLE} photos allowed per vehicle. Only the first ${remainingSlots} photo(s) were selected.`
      );
    }

    const validFiles = [];

    for (const file of filesToProcess) {
      const check = validateImageFile(file);
      if (!check.valid) {
        setUploadError(check.error);
      } else {
        validFiles.push(file);
      }
    }

    if (validFiles.length === 0) return;

    const newUploads = validFiles.map((file, idx) => ({
      id: `${Date.now()}-${idx}`,
      name: file.name,
      preview: URL.createObjectURL(file),
      stage: "compressing",
      progress: 5,
    }));

    setUploadingFiles((prev) => [...prev, ...newUploads]);

    const uploadedResults = [];

    for (let i = 0; i < validFiles.length; i++) {
      const file = validFiles[i];
      const tempItem = newUploads[i];

      try {
        const result = await uploadVehicleImage(
          file,
          vehicleType,
          vehicleFolderId,
          ({ stage, progress }) => {
            setUploadingFiles((prev) =>
              prev.map((u) =>
                u.id === tempItem.id ? { ...u, stage, progress } : u
              )
            );
          }
        );

        uploadedResults.push({
          ...result,
          is_primary: images.length === 0 && uploadedResults.length === 0,
        });
      } catch (err) {
        setUploadError(err.message || `Failed to upload ${file.name}`);
      } finally {
        URL.revokeObjectURL(tempItem.preview);
        setUploadingFiles((prev) => prev.filter((u) => u.id !== tempItem.id));
      }
    }

    if (uploadedResults.length > 0) {
      const hasPrimary = images.some((img) => img.is_primary);
      const next = [...images, ...uploadedResults].map((img, idx) => ({
        ...img,
        is_primary: hasPrimary ? Boolean(img.is_primary) : idx === 0,
      }));
      onChange(next);
    }
  };

  const handleReplaceFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || replaceIndex === null) return;

    setUploadError("");
    const check = validateImageFile(file);
    if (!check.valid) {
      setUploadError(check.error);
      setReplaceIndex(null);
      return;
    }

    const targetIndex = replaceIndex;
    setReplaceIndex(null);

    const tempId = `replace-${Date.now()}`;
    const preview = URL.createObjectURL(file);
    setUploadingFiles((prev) => [
      ...prev,
      { id: tempId, name: file.name, preview, stage: "compressing", progress: 5 },
    ]);

    try {
      const result = await uploadVehicleImage(
        file,
        vehicleType,
        vehicleFolderId,
        ({ stage, progress }) => {
          setUploadingFiles((prev) =>
            prev.map((u) => (u.id === tempId ? { ...u, stage, progress } : u))
          );
        }
      );

      const oldItem = images[targetIndex];
      if (oldItem?.storage_path && onTrackRemovedPath) {
        onTrackRemovedPath(oldItem.storage_path);
      }

      const next = images.map((img, idx) =>
        idx === targetIndex
          ? {
              ...result,
              is_primary: Boolean(oldItem?.is_primary),
            }
          : img
      );
      onChange(next);
    } catch (err) {
      // Keep existing image intact if compression or upload fails
      setUploadError(err.message || "Failed to replace image.");
    } finally {
      URL.revokeObjectURL(preview);
      setUploadingFiles((prev) => prev.filter((u) => u.id !== tempId));
    }
  };

  const handleSetPrimary = (index) => {
    const next = images.map((img, idx) => ({
      ...img,
      is_primary: idx === index,
    }));
    onChange(next);
  };

  const handleRemove = (index) => {
    const target = images[index];
    if (target?.storage_path && onTrackRemovedPath) {
      onTrackRemovedPath(target.storage_path);
    }

    const filtered = images.filter((_, idx) => idx !== index);
    if (filtered.length > 0 && !filtered.some((img) => img.is_primary)) {
      filtered[0] = { ...filtered[0], is_primary: true };
    }
    onChange(filtered);
  };

  const handleMove = (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= images.length) return;
    const next = [...images];
    const [moved] = next.splice(index, 1);
    next.splice(targetIdx, 0, moved);
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <label className="block text-sm font-bold text-[#00132D]">
            Vehicle Photos ({images.length} / {MAX_PHOTOS_PER_VEHICLE})
          </label>
          <p className="text-xs text-slate-500">
            Upload up to {MAX_PHOTOS_PER_VEHICLE} photos (JPG, PNG, or WEBP). Automatically
            compressed to WebP (&le; 250 KB) before upload.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={remainingSlots === 0 || isUploading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0969F5] text-white text-xs sm:text-sm font-semibold hover:bg-[#0755C9] transition-colors cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Upload className="w-4 h-4" />
          <span>
            {remainingSlots === 0
              ? `Limit Reached (${MAX_PHOTOS_PER_VEHICLE}/${MAX_PHOTOS_PER_VEHICLE})`
              : isUploading
              ? "Processing..."
              : "Upload Photos"}
          </span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => {
            handleFilesSelected(e.target.files);
            e.target.value = "";
          }}
        />

        <input
          ref={replaceInputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleReplaceFile}
        />
      </div>

      {uploadError && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Compression & Upload Progress Previews */}
      {uploadingFiles.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {uploadingFiles.map((item) => (
            <div
              key={item.id}
              className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#0969F5]/40 bg-[#F4F8FF]"
            >
              <img
                src={item.preview}
                alt={item.name}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#00132D]/55 text-white p-2 text-center">
                <Loader2 className="w-5 h-5 animate-spin mb-1.5" />
                <span className="text-[11px] font-semibold">
                  {item.stage === "compressing" ? "Compressing" : "Uploading"} {item.progress}%
                </span>
                <div className="w-full h-1.5 bg-white/30 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="h-full bg-[#0969F5] transition-all duration-200"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Existing / Uploaded Images Grid */}
      {images.length === 0 && uploadingFiles.length === 0 ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-10 px-4 rounded-2xl border-2 border-dashed border-slate-300 bg-[#F4F8FF]/60 hover:border-[#0969F5] hover:bg-[#F4F8FF] transition-colors flex flex-col items-center justify-center text-center cursor-pointer"
        >
          <div className="w-12 h-12 rounded-xl bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mb-3">
            <ImageIcon className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-[#00132D]">Click to select vehicle photos</p>
          <p className="text-xs text-slate-500 mt-1">
            Supports JPG, PNG, and WEBP (auto-compressed to WebP &le; 250 KB)
          </p>
        </button>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div
              key={`${img.image_url}-${idx}`}
              className={`rounded-xl border overflow-hidden bg-white shadow-2xs transition-all ${
                img.is_primary
                  ? "border-[#0969F5] ring-2 ring-[#0969F5]/20"
                  : "border-slate-200"
              }`}
            >
              <div className="relative aspect-[4/3] bg-[#F4F8FF]">
                <img
                  src={img.image_url}
                  alt={img.file_name || `Vehicle photo ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                {img.is_primary && (
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0969F5] text-white text-[11px] font-bold shadow-xs">
                    <Star className="w-3 h-3 fill-white" />
                    Primary
                  </span>
                )}
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#00132D]/75 text-white text-[11px] font-semibold">
                  #{idx + 1}
                </span>
              </div>

              {/* Compression / File Size Info */}
              {(img.original_size || img.file_size) && (
                <div className="px-2.5 py-1.5 bg-[#F4F8FF] border-t border-slate-100 text-[11px] text-slate-600 flex items-center justify-between gap-1">
                  {img.original_size ? (
                    <>
                      <span className="truncate">
                        {formatFileSize(img.original_size)} &rarr;{" "}
                        <strong className="text-[#00132D]">{formatFileSize(img.file_size)}</strong>
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-bold shrink-0">
                        {img.saved_percent}% saved
                      </span>
                    </>
                  ) : (
                    <span>Size: {formatFileSize(img.file_size)}</span>
                  )}
                </div>
              )}

              <div className="p-2.5 flex items-center justify-between gap-1 bg-slate-50 border-t border-slate-100">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleMove(idx, -1)}
                    disabled={idx === 0}
                    title="Move Left"
                    aria-label="Move image left"
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-white hover:text-[#0969F5] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMove(idx, 1)}
                    disabled={idx === images.length - 1}
                    title="Move Right"
                    aria-label="Move image right"
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-white hover:text-[#0969F5] disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {!img.is_primary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(idx)}
                      title="Set as Primary Image"
                      className="px-2 py-1 rounded-lg text-[11px] font-semibold text-[#0969F5] hover:bg-[#E8F1FF] cursor-pointer"
                    >
                      Set Cover
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => {
                      setReplaceIndex(idx);
                      replaceInputRef.current?.click();
                    }}
                    title="Replace Photo"
                    aria-label="Replace photo"
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-white hover:text-[#0969F5] disabled:opacity-40 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={isUploading}
                    onClick={() => handleRemove(idx)}
                    title="Remove Photo"
                    aria-label="Remove photo"
                    className="p-1.5 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 disabled:opacity-40 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageManager;
