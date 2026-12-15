import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams, Link } from "react-router-dom";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import VehicleForm from "../../components/admin/VehicleForm";
import { fetchAdminVehicleById, updateVehicle } from "../../services/vehicleService";

const AdminEditVehicle = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const preferredType = searchParams.get("type");
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    const loadVehicle = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchAdminVehicleById(id, preferredType);
        if (active) {
          if (!data) {
            setError("Vehicle not found.");
          } else {
            setVehicle(data);
          }
        }
      } catch (err) {
        if (active) setError(err.message || "Failed to load vehicle details.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadVehicle();
    return () => {
      active = false;
    };
  }, [id, preferredType]);

  const handleSubmit = async (formData, images, removedStoragePaths) => {
    if (!vehicle) return;
    setSubmitting(true);
    try {
      await updateVehicle(
        vehicle.id,
        vehicle.type,
        formData,
        images,
        removedStoragePaths
      );
      navigate(vehicle.type === "car" ? "/admin/cars" : "/admin/bikes", {
        replace: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title={
        vehicle
          ? `Edit ${vehicle.brand} ${vehicle.name}`
          : "Edit Vehicle"
      }
      subtitle="Update vehicle details, availability, or photo gallery"
      actions={
        <Link
          to={vehicle?.type === "car" ? "/admin/cars" : "/admin/bikes"}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#00132D] hover:bg-slate-50"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back</span>
        </Link>
      }
    >
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200/90">
          <Loader2 className="w-8 h-8 text-[#0969F5] animate-spin mb-3" />
          <p className="text-sm text-slate-500">Loading vehicle details...</p>
        </div>
      ) : error ? (
        <div className="p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-sm">{error}</p>
            <Link
              to="/admin/dashboard"
              className="inline-block mt-2 text-xs font-semibold underline"
            >
              Return to Dashboard
            </Link>
          </div>
        </div>
      ) : (
        <VehicleForm
          mode="edit"
          vehicleType={vehicle.type}
          initialData={vehicle}
          onSubmit={handleSubmit}
          onCancel={() =>
            navigate(vehicle.type === "car" ? "/admin/cars" : "/admin/bikes")
          }
          submitting={submitting}
        />
      )}
    </AdminLayout>
  );
};

export default AdminEditVehicle;
