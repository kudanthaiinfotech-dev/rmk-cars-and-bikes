import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import AdminLayout from "../../components/admin/AdminLayout";
import VehicleForm from "../../components/admin/VehicleForm";
import { createVehicle } from "../../services/vehicleService";

const AdminAddVehicle = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = searchParams.get("type") === "car" ? "car" : "bike";
  const [vehicleType, setVehicleType] = useState(initialType);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleTypeChange = (nextType) => {
    setVehicleType(nextType);
    setSearchParams({ type: nextType }, { replace: true });
  };

  const handleSubmit = async (formData, images) => {
    setSubmitting(true);
    try {
      await createVehicle(vehicleType, formData, images);
      navigate(vehicleType === "car" ? "/admin/cars" : "/admin/bikes", {
        replace: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout
      title={`Add New ${vehicleType === "car" ? "Car" : "Bike"}`}
      subtitle="Create a new vehicle listing with specifications and photos"
    >
      <VehicleForm
        mode="add"
        vehicleType={vehicleType}
        onTypeChange={handleTypeChange}
        onSubmit={handleSubmit}
        onCancel={() =>
          navigate(vehicleType === "car" ? "/admin/cars" : "/admin/bikes")
        }
        submitting={submitting}
      />
    </AdminLayout>
  );
};

export default AdminAddVehicle;
