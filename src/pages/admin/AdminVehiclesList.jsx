import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  PlusCircle,
  Search,
  Edit,
  Trash2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Bike,
  Car,
} from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import ConfirmDialog from "../../components/admin/ConfirmDialog";
import {
  fetchAdminVehicles,
  deleteVehicle,
  updateVehicleStatus,
} from "../../services/vehicleService";
import { formatPrice } from "../../utils/config";

const ITEMS_PER_PAGE = 8;

const AdminVehiclesList = ({ type = "bike" }) => {
  const isCar = type === "car";
  const label = isCar ? "Cars" : "Bikes";
  const singular = isCar ? "Car" : "Bike";

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [page, setPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    let active = true;
    const loadVehicles = async () => {
      try {
        const data = await fetchAdminVehicles(type);
        if (active) setVehicles(data);
      } catch (err) {
        if (active) {
          setError(err.message || `Failed to load ${label.toLowerCase()}.`);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadVehicles();
    return () => {
      active = false;
    };
  }, [type, label]);

  const brands = useMemo(() => {
    const unique = Array.from(new Set(vehicles.map((v) => v.brand).filter(Boolean)));
    return unique.sort((a, b) => a.localeCompare(b));
  }, [vehicles]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = vehicles.filter((v) => {
      if (brandFilter !== "all" && v.brand !== brandFilter) return false;
      if (statusFilter !== "all" && v.status !== statusFilter) return false;
      if (!q) return true;
      return (
        v.name.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        (v.registrationNumber && v.registrationNumber.toLowerCase().includes(q))
      );
    });

    return list.sort((a, b) => {
      if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [vehicles, search, brandFilter, statusFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleToggleStatus = async (vehicle) => {
    const nextStatus = vehicle.status === "sold" ? "available" : "sold";
    try {
      setUpdatingId(vehicle.id);
      setError("");
      await updateVehicleStatus(vehicle.id, type, nextStatus);
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === vehicle.id ? { ...v, status: nextStatus, availability: nextStatus } : v
        )
      );
      setNotice(
        `${vehicle.brand} ${vehicle.name} marked as ${nextStatus === "sold" ? "Sold" : "Available"}.`
      );
    } catch (err) {
      setError(err.message || "Failed to update availability status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      setError("");
      await deleteVehicle(deleteTarget.id, type);
      setVehicles((prev) => prev.filter((v) => v.id !== deleteTarget.id));
      setNotice(`${deleteTarget.brand} ${deleteTarget.name} was deleted successfully.`);
      setDeleteTarget(null);
    } catch (err) {
      setError(err.message || `Failed to delete ${singular.toLowerCase()}.`);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <AdminLayout
      title={`Manage ${label}`}
      subtitle={`Add, edit, or update availability for ${label.toLowerCase()}`}
      actions={
        <Link
          to={`/admin/vehicles/add?type=${type}`}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0969F5] text-white text-xs sm:text-sm font-semibold hover:bg-[#0755C9] transition-colors shadow-xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add {singular}</span>
        </Link>
      }
    >
      {notice && (
        <div className="mb-5 flex items-center justify-between gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{notice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="text-xs font-bold underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="mb-5 flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Search & Filters */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${label.toLowerCase()}...`}
            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#18243A] focus:outline-none focus:border-[#0969F5]"
          />
        </div>

        <select
          value={brandFilter}
          onChange={(e) => {
            setBrandFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by brand"
          className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#18243A] bg-white focus:outline-none focus:border-[#0969F5]"
        >
          <option value="all">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by status"
          className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#18243A] bg-white focus:outline-none focus:border-[#0969F5]"
        >
          <option value="all">All Statuses</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort vehicles"
          className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-[#18243A] bg-white focus:outline-none focus:border-[#0969F5]"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="oldest">Sort: Oldest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {/* Table / Empty / Loading */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center bg-white rounded-2xl border border-slate-200/90">
          <Loader2 className="w-8 h-8 text-[#0969F5] animate-spin mb-3" />
          <p className="text-sm text-slate-500">Loading {label.toLowerCase()}...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 p-12 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mx-auto mb-3">
            {isCar ? <Car className="w-6 h-6" /> : <Bike className="w-6 h-6" />}
          </div>
          <h3 className="font-display text-lg font-bold text-[#00132D] mb-1">
            No {label.toLowerCase()} found
          </h3>
          <p className="text-sm text-slate-500 mb-5">
            {vehicles.length === 0
              ? `You haven't added any ${label.toLowerCase()} yet.`
              : "Try adjusting your search or filter criteria."}
          </p>
          <Link
            to={`/admin/vehicles/add?type=${type}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0969F5] text-white text-sm font-semibold hover:bg-[#0755C9]"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add {singular}</span>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F4F8FF] text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                  <th className="py-3.5 px-5">Vehicle</th>
                  <th className="py-3.5 px-4">Year &amp; KM</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {paginated.map((vehicle) => {
                  const isSold = vehicle.status === "sold";
                  return (
                    <tr key={vehicle.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={vehicle.primaryImage || ""}
                            alt={`${vehicle.brand} ${vehicle.name}`}
                            className="w-14 h-10 rounded-lg object-cover bg-[#F4F8FF] border border-slate-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-[#00132D] truncate">
                              {vehicle.brand} {vehicle.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {vehicle.model}
                              {vehicle.registrationNumber
                                ? ` • ${vehicle.registrationNumber}`
                                : ""}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <p className="font-semibold text-[#00132D]">{vehicle.manufactureYear}</p>
                        <p className="text-xs text-slate-500">
                          {vehicle.kilometersDriven.toLocaleString("en-IN")} km
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-[#00132D]">{formatPrice(vehicle.price)}</p>
                        {vehicle.negotiable && (
                          <span className="text-[11px] text-[#0969F5] font-semibold">
                            Negotiable
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(vehicle)}
                          disabled={updatingId === vehicle.id}
                          title="Click to toggle Available / Sold"
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase transition-colors cursor-pointer disabled:opacity-50 ${
                            isSold
                              ? "bg-slate-900 text-white hover:bg-slate-800"
                              : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          }`}
                        >
                          {updatingId === vehicle.id
                            ? "Updating..."
                            : isSold
                            ? "Sold"
                            : "Available"}
                        </button>
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to={`/admin/vehicles/edit/${vehicle.id}?type=${type}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#00132D] hover:border-[#0969F5] hover:text-[#0969F5] hover:bg-[#F4F8FF] transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(vehicle)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>
                Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
                {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-2 font-semibold">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${singular}?`}
        message={
          deleteTarget
            ? `Are you sure you want to permanently delete "${deleteTarget.brand} ${deleteTarget.name} ${deleteTarget.model}"? This action cannot be undone.`
            : ""
        }
        confirmLabel={`Delete ${singular}`}
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminLayout>
  );
};

export default AdminVehiclesList;
