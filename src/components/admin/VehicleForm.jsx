import { useState } from "react";
import { Plus, X, Save, Loader2, AlertCircle } from "lucide-react";
import ImageManager from "./ImageManager";

const DEFAULT_BIKE_FEATURES = [
  "Dual-Channel ABS",
  "Electric Start",
  "Disc Brakes",
  "Alloy Wheels",
  "LED Headlight",
];

const DEFAULT_CAR_FEATURES = [
  "Air Conditioning",
  "Power Steering",
  "Power Windows",
  "Dual Airbags",
  "ABS with EBD",
  "Touchscreen Infotainment",
  "Rear Parking Camera",
];

const VehicleForm = ({
  mode = "add",
  vehicleType = "bike",
  onTypeChange,
  initialData = null,
  onSubmit,
  onCancel,
  submitting = false,
}) => {
  const [folderId] = useState(
    () => initialData?.id || `draft-${Date.now()}`
  );

  const [form, setForm] = useState({
    name: initialData?.name || "",
    brand: initialData?.brand || "",
    model: initialData?.model || "",
    manufactureYear: initialData?.manufactureYear || new Date().getFullYear(),
    registrationYear: initialData?.registrationYear || "",
    price: initialData?.price ?? "",
    negotiable: initialData?.negotiable ?? true,
    color: initialData?.color || "",
    kilometersDriven: initialData?.kilometersDriven ?? "",
    fuelType: initialData?.fuelType || "Petrol",
    transmission: initialData?.transmission || "Manual",
    engineCapacity: initialData?.engineCapacity || "",
    ownership: initialData?.ownership || "First Owner",
    condition: initialData?.condition || "Good",
    seatingCapacity: initialData?.seatingCapacity ?? 5,
    registrationNumber: initialData?.registrationNumber || "",
    showRegistrationNumber: initialData?.showRegistrationNumber ?? false,
    description: initialData?.description || "",
    features: initialData?.features || [],
    status: initialData?.status || "available",
    featured: initialData?.featured ?? false,
  });

  const [images, setImages] = useState(() => {
    if (initialData?.imageRecords?.length) {
      return initialData.imageRecords.map((img) => ({
        image_url: img.image_url,
        storage_path: img.storage_path || null,
        file_name: img.file_name || null,
        file_size: img.file_size || null,
        mime_type: img.mime_type || null,
        is_primary: Boolean(img.is_primary),
      }));
    }
    if (initialData?.primaryImage) {
      return [{ image_url: initialData.primaryImage, is_primary: true }];
    }
    return [];
  });

  const [removedStoragePaths, setRemovedStoragePaths] = useState([]);
  const [isUploadingImages, setIsUploadingImages] = useState(false);
  const [featureInput, setFeatureInput] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const addFeature = (text) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    if (!form.features.includes(cleaned)) {
      updateField("features", [...form.features, cleaned]);
    }
    setFeatureInput("");
  };

  const removeFeature = (feature) => {
    updateField(
      "features",
      form.features.filter((f) => f !== feature)
    );
  };

  const validate = () => {
    const nextErrors = {};
    const currentYear = new Date().getFullYear() + 1;

    if (!form.brand.trim()) nextErrors.brand = "Brand is required.";
    if (!form.name.trim()) nextErrors.name = "Vehicle name is required.";
    if (!form.model.trim()) nextErrors.model = "Model / variant is required.";

    const mYear = Number(form.manufactureYear);
    if (!mYear || mYear < 1980 || mYear > currentYear) {
      nextErrors.manufactureYear = `Enter a valid year between 1980 and ${currentYear}.`;
    }

    if (form.registrationYear) {
      const rYear = Number(form.registrationYear);
      if (rYear < 1980 || rYear > currentYear) {
        nextErrors.registrationYear = `Enter a valid registration year between 1980 and ${currentYear}.`;
      }
    }

    const priceNum = Number(form.price);
    if (form.price === "" || Number.isNaN(priceNum) || priceNum < 0) {
      nextErrors.price = "Enter a valid price in INR.";
    }

    const kmNum = Number(form.kilometersDriven);
    if (form.kilometersDriven === "" || Number.isNaN(kmNum) || kmNum < 0) {
      nextErrors.kilometersDriven = "Enter valid kilometers driven.";
    }

    if (vehicleType === "car") {
      const seats = Number(form.seatingCapacity);
      if (!seats || seats < 2 || seats > 12) {
        nextErrors.seatingCapacity = "Seating capacity must be between 2 and 12.";
      }
    }

    if (!form.description.trim()) {
      nextErrors.description = "Please provide a brief vehicle description.";
    }

    if (images.length === 0) {
      nextErrors.images = "Please upload at least one photo of the vehicle.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    if (isUploadingImages) {
      setSubmitError("Please wait for all image uploads to finish before saving.");
      return;
    }
    if (!validate()) return;

    try {
      await onSubmit(form, images, removedStoragePaths);
    } catch (err) {
      setSubmitError(err.message || "Failed to save vehicle. Please try again.");
    }
  };

  const inputClass = (field) =>
    `w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#18243A] bg-white focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
        : "border-slate-300 focus:border-[#0969F5] focus:ring-[#0969F5]/15"
    }`;

  const suggestedFeatures =
    vehicleType === "car" ? DEFAULT_CAR_FEATURES : DEFAULT_BIKE_FEATURES;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitError && (
        <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Vehicle Type Switcher (Add mode only) */}
      {mode === "add" && onTypeChange && (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs">
          <label className="block text-sm font-bold text-[#00132D] mb-3">
            Select Vehicle Category
          </label>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            <button
              type="button"
              onClick={() => onTypeChange("bike")}
              className={`py-2.5 px-4 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                vehicleType === "bike"
                  ? "bg-[#0969F5] text-white border-[#0969F5] shadow-xs"
                  : "bg-[#F4F8FF] text-[#00132D] border-slate-200 hover:border-[#0969F5]"
              }`}
            >
              Bike / Scooter
            </button>
            <button
              type="button"
              onClick={() => onTypeChange("car")}
              className={`py-2.5 px-4 rounded-xl text-sm font-bold border transition-all cursor-pointer ${
                vehicleType === "car"
                  ? "bg-[#0969F5] text-white border-[#0969F5] shadow-xs"
                  : "bg-[#F4F8FF] text-[#00132D] border-slate-200 hover:border-[#0969F5]"
              }`}
            >
              Car / SUV
            </button>
          </div>
        </div>
      )}

      {/* Basic Info & Pricing */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-5">
        <h2 className="font-display text-lg font-bold text-[#00132D] border-b border-slate-100 pb-3">
          Basic Information &amp; Pricing
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Brand <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.brand}
              onChange={(e) => updateField("brand", e.target.value)}
              placeholder={vehicleType === "car" ? "e.g. Maruti Suzuki" : "e.g. Royal Enfield"}
              className={inputClass("brand")}
            />
            {errors.brand && <p className="text-xs text-red-600 mt-1">{errors.brand}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {vehicleType === "car" ? "Car Name" : "Bike Name"} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder={vehicleType === "car" ? "e.g. Swift" : "e.g. Classic 350"}
              className={inputClass("name")}
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Model / Variant <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.model}
              onChange={(e) => updateField("model", e.target.value)}
              placeholder={vehicleType === "car" ? "e.g. VXI" : "e.g. Dual Channel ABS"}
              className={inputClass("model")}
            />
            {errors.model && <p className="text-xs text-red-600 mt-1">{errors.model}</p>}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Manufacture Year <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={form.manufactureYear}
              onChange={(e) => updateField("manufactureYear", e.target.value)}
              className={inputClass("manufactureYear")}
            />
            {errors.manufactureYear && (
              <p className="text-xs text-red-600 mt-1">{errors.manufactureYear}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Registration Year
            </label>
            <input
              type="number"
              value={form.registrationYear}
              onChange={(e) => updateField("registrationYear", e.target.value)}
              placeholder="Optional"
              className={inputClass("registrationYear")}
            />
            {errors.registrationYear && (
              <p className="text-xs text-red-600 mt-1">{errors.registrationYear}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Price (INR) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              value={form.price}
              onChange={(e) => updateField("price", e.target.value)}
              placeholder="e.g. 165000"
              className={inputClass("price")}
            />
            {errors.price && <p className="text-xs text-red-600 mt-1">{errors.price}</p>}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#00132D] cursor-pointer">
            <input
              type="checkbox"
              checked={form.negotiable}
              onChange={(e) => updateField("negotiable", e.target.checked)}
              className="w-4 h-4 rounded text-[#0969F5] focus:ring-[#0969F5]"
            />
            <span>Price Negotiable</span>
          </label>

          <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#00132D] cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => updateField("featured", e.target.checked)}
              className="w-4 h-4 rounded text-[#0969F5] focus:ring-[#0969F5]"
            />
            <span>Feature on Home Page</span>
          </label>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700">Status:</span>
            <select
              value={form.status}
              onChange={(e) => updateField("status", e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#00132D] bg-white focus:outline-none focus:border-[#0969F5]"
            >
              <option value="available">Available</option>
              <option value="sold">Sold</option>
            </select>
          </div>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-5">
        <h2 className="font-display text-lg font-bold text-[#00132D] border-b border-slate-100 pb-3">
          Specifications &amp; Ownership
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Kilometers Driven <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min="0"
              value={form.kilometersDriven}
              onChange={(e) => updateField("kilometersDriven", e.target.value)}
              placeholder="e.g. 14500"
              className={inputClass("kilometersDriven")}
            />
            {errors.kilometersDriven && (
              <p className="text-xs text-red-600 mt-1">{errors.kilometersDriven}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Fuel Type</label>
            <select
              value={form.fuelType}
              onChange={(e) => updateField("fuelType", e.target.value)}
              className={inputClass("fuelType")}
            >
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="CNG">CNG</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Transmission</label>
            <select
              value={form.transmission}
              onChange={(e) => updateField("transmission", e.target.value)}
              className={inputClass("transmission")}
            >
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
              <option value="CVT">CVT</option>
              <option value="AMT">AMT</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Engine Capacity
            </label>
            <input
              type="text"
              value={form.engineCapacity}
              onChange={(e) => updateField("engineCapacity", e.target.value)}
              placeholder={vehicleType === "car" ? "e.g. 1197cc" : "e.g. 349cc"}
              className={inputClass("engineCapacity")}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Color</label>
            <input
              type="text"
              value={form.color}
              onChange={(e) => updateField("color", e.target.value)}
              placeholder="e.g. Pearl White"
              className={inputClass("color")}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Ownership</label>
            <select
              value={form.ownership}
              onChange={(e) => updateField("ownership", e.target.value)}
              className={inputClass("ownership")}
            >
              <option value="First Owner">First Owner</option>
              <option value="Second Owner">Second Owner</option>
              <option value="Third Owner">Third Owner</option>
              <option value="Fourth+ Owner">Fourth+ Owner</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Condition</label>
            <select
              value={form.condition}
              onChange={(e) => updateField("condition", e.target.value)}
              className={inputClass("condition")}
            >
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>

          {vehicleType === "car" && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Seating Capacity
              </label>
              <input
                type="number"
                min="2"
                max="12"
                value={form.seatingCapacity}
                onChange={(e) => updateField("seatingCapacity", e.target.value)}
                className={inputClass("seatingCapacity")}
              />
              {errors.seatingCapacity && (
                <p className="text-xs text-red-600 mt-1">{errors.seatingCapacity}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Registration Number (Private by default)
            </label>
            <input
              type="text"
              value={form.registrationNumber}
              onChange={(e) => updateField("registrationNumber", e.target.value.toUpperCase())}
              placeholder="e.g. TN 49 AB 1234"
              className={inputClass("registrationNumber")}
            />
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 mt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.showRegistrationNumber}
                onChange={(e) => updateField("showRegistrationNumber", e.target.checked)}
                className="w-3.5 h-3.5 rounded text-[#0969F5]"
              />
              <span>Show registration number publicly</span>
            </label>
          </div>
        </div>
      </div>

      {/* Description & Features */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-5">
        <h2 className="font-display text-lg font-bold text-[#00132D] border-b border-slate-100 pb-3">
          Description &amp; Key Features
        </h2>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={4}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Describe the vehicle's condition, service history, and highlights..."
            className={inputClass("description")}
          />
          {errors.description && (
            <p className="text-xs text-red-600 mt-1">{errors.description}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Key Features
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addFeature(featureInput);
                }
              }}
              placeholder="Type a feature and press Enter (e.g. Dual Airbags)"
              className={inputClass("features")}
            />
            <button
              type="button"
              onClick={() => addFeature(featureInput)}
              className="px-4 py-2.5 rounded-xl bg-[#E8F1FF] text-[#0969F5] font-semibold text-sm hover:bg-[#0969F5] hover:text-white transition-colors cursor-pointer shrink-0 inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>

          {/* Quick Add Suggestions */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {suggestedFeatures
              .filter((f) => !form.features.includes(f))
              .map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => addFeature(suggestion)}
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#E8F1FF] text-slate-600 hover:text-[#0969F5] text-xs font-medium transition-colors cursor-pointer"
                >
                  + {suggestion}
                </button>
              ))}
          </div>

          {/* Selected Features */}
          {form.features.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-slate-100">
              {form.features.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold"
                >
                  <span>{feature}</span>
                  <button
                    type="button"
                    onClick={() => removeFeature(feature)}
                    aria-label={`Remove ${feature}`}
                    className="hover:text-red-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image Manager */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-2xs space-y-3">
        <ImageManager
          vehicleType={vehicleType}
          vehicleFolderId={folderId}
          images={images}
          onChange={(nextImages) => {
            setImages(nextImages);
            if (errors.images) setErrors((prev) => ({ ...prev, images: "" }));
          }}
          onTrackRemovedPath={(path) =>
            setRemovedStoragePaths((prev) => [...prev, path])
          }
          onUploadingChange={setIsUploadingImages}
        />
        {errors.images && <p className="text-xs text-red-600">{errors.images}</p>}
      </div>

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting || isUploadingImages}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0969F5] text-white text-sm font-semibold hover:bg-[#0755C9] transition-colors shadow-xs cursor-pointer disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>{mode === "add" ? "Save Vehicle" : "Update Vehicle"}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default VehicleForm;
