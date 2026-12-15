import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bike,
  Car,
  CheckCircle2,
  Tag,
  PlusCircle,
  Edit,
  Loader2,
  AlertCircle,
} from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { fetchDashboardStats } from "../../services/vehicleService";
import { formatPrice } from "../../utils/config";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalBikes: 0,
    totalCars: 0,
    availableVehicles: 0,
    soldVehicles: 0,
    recentVehicles: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadStats = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchDashboardStats();
        if (active) setStats(data);
      } catch (err) {
        if (active) setError(err.message || "Failed to load dashboard overview.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    {
      label: "Total Bikes",
      value: stats.totalBikes,
      icon: Bike,
      bg: "bg-[#E8F1FF]",
      color: "text-[#0969F5]",
      to: "/admin/bikes",
    },
    {
      label: "Total Cars",
      value: stats.totalCars,
      icon: Car,
      bg: "bg-[#E8F1FF]",
      color: "text-[#0969F5]",
      to: "/admin/cars",
    },
    {
      label: "Available Vehicles",
      value: stats.availableVehicles,
      icon: CheckCircle2,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
      to: "/admin/bikes",
    },
    {
      label: "Sold Vehicles",
      value: stats.soldVehicles,
      icon: Tag,
      bg: "bg-slate-100",
      color: "text-slate-700",
      to: "/admin/cars",
    },
  ];

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Monitor your bike & car inventory at RMK Cars & Bikes"
      actions={
        <Link
          to="/admin/vehicles/add"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0969F5] text-white text-xs sm:text-sm font-semibold hover:bg-[#0755C9] transition-colors shadow-xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Vehicle</span>
        </Link>
      }
    >
      {error && (
        <div className="mb-6 flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#0969F5] animate-spin mb-3" />
          <p className="text-sm text-slate-500 font-medium">Loading inventory stats...</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.label}
                  to={card.to}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs hover:border-[#0969F5]/40 hover:shadow-md transition-all flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {card.label}
                    </p>
                    <p className="font-display text-3xl font-extrabold text-[#00132D] mt-1.5">
                      {card.value}
                    </p>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-xl ${card.bg} ${card.color} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/admin/vehicles/add?type=bike"
              className="flex items-center justify-between p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0969F5]/40 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center">
                  <Bike className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#00132D]">
                    Add New Bike
                  </h2>
                  <p className="text-xs text-slate-500">
                    Publish a pre-owned motorcycle or scooter listing
                  </p>
                </div>
              </div>
              <PlusCircle className="w-5 h-5 text-[#0969F5]" />
            </Link>

            <Link
              to="/admin/vehicles/add?type=car"
              className="flex items-center justify-between p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0969F5]/40 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#00132D]">
                    Add New Car
                  </h2>
                  <p className="text-xs text-slate-500">
                    Publish a pre-owned hatchback, sedan, or SUV listing
                  </p>
                </div>
              </div>
              <PlusCircle className="w-5 h-5 text-[#0969F5]" />
            </Link>
          </div>

          {/* Recently Added Vehicles */}
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-[#00132D]">
                  Recently Added Vehicles
                </h2>
                <p className="text-xs text-slate-500">
                  Latest bikes and cars added to your showroom inventory
                </p>
              </div>
            </div>

            {stats.recentVehicles.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No vehicles found in the database yet. Click &ldquo;Add Vehicle&rdquo; to create
                your first listing.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F4F8FF] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                      <th className="py-3 px-5">Vehicle</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Year</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {stats.recentVehicles.map((vehicle) => {
                      const isSold = vehicle.status === "sold";
                      return (
                        <tr key={`${vehicle.type}-${vehicle.id}`} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <img
                                src={vehicle.primaryImage || "/images/bikes/classic-350-1.jpg"}
                                alt={`${vehicle.brand} ${vehicle.name}`}
                                className="w-12 h-9 rounded-lg object-cover bg-[#F4F8FF] border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-[#00132D] truncate">
                                  {vehicle.brand} {vehicle.name}
                                </p>
                                <p className="text-xs text-slate-500 truncate">{vehicle.model}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold capitalize">
                              {vehicle.type}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 font-medium">
                            {vehicle.manufactureYear}
                          </td>
                          <td className="py-3.5 px-4 font-bold text-[#00132D]">
                            {formatPrice(vehicle.price)}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold uppercase ${
                                isSold
                                  ? "bg-slate-900 text-white"
                                  : "bg-emerald-50 text-emerald-700"
                              }`}
                            >
                              {isSold ? "Sold" : "Available"}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <Link
                              to={`/admin/vehicles/edit/${vehicle.id}?type=${vehicle.type}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#00132D] hover:border-[#0969F5] hover:text-[#0969F5] hover:bg-[#F4F8FF] transition-colors"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminDashboard;
