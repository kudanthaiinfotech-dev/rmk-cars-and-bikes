import { useEffect, useMemo, useState } from "react";
import { Loader2, AlertCircle } from "lucide-react";
import SEO from "../components/SEO";
import VehicleFilters from "../components/VehicleFilters";
import VehicleGrid from "../components/VehicleGrid";
import { fetchPublicVehicles } from "../services/vehicleService";
import { isSupabaseConfigured } from "../lib/supabase";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [error, setError] = useState(
    isSupabaseConfigured ? "" : "Database connection is not configured."
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured) {
      return;
    }

    const loadCars = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await fetchPublicVehicles("car");
        if (active) setCars(data);
      } catch (err) {
        if (active) setError(err.message || "Unable to load cars right now.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadCars();
    return () => {
      active = false;
    };
  }, []);

  const filteredCars = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return cars;

    return cars.filter(
      (car) =>
        car.name.toLowerCase().includes(query) ||
        car.brand.toLowerCase().includes(query) ||
        car.model.toLowerCase().includes(query)
    );
  }, [cars, search]);

  const handleReset = () => {
    setSearch("");
  };

  return (
    <>
      <SEO
        title="Second Hand Cars in Kumbakonam | Explore Our Cars | RMK Cars & Bikes"
        description="Find quality pre-owned and used cars in Kumbakonam at competitive prices with trusted consultancy assistance from RMK Cars & Bikes."
      />

      {/* Page Header */}
      <section className="bg-[#00132D] text-white py-12 sm:py-16 border-b border-[#071D40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0969F5]/20 border border-[#0969F5]/40 text-[#A7C8FF] text-xs font-bold uppercase tracking-wider mb-3">
            Pre-Owned Four-Wheelers
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Explore Our Cars
          </h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm sm:text-base">
            Find quality pre-owned cars at competitive prices with trusted consultancy assistance.
          </p>
        </div>
      </section>

      {/* Search & Grid */}
      <section className="py-8 sm:py-14 bg-[#F4F8FF] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VehicleFilters
            type="car"
            search={search}
            onSearchChange={setSearch}
            onReset={handleReset}
            totalCount={filteredCars.length}
          />

          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 text-[#0969F5] animate-spin mb-3" />
              <p className="text-sm text-slate-600 font-medium">Loading available cars...</p>
            </div>
          ) : error ? (
            <div className="max-w-xl mx-auto p-6 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span className="text-sm">{error}</span>
            </div>
          ) : (
            <VehicleGrid
              vehicles={filteredCars}
              type="car"
              onResetFilters={handleReset}
            />
          )}
        </div>
      </section>
    </>
  );
};

export default Cars;
