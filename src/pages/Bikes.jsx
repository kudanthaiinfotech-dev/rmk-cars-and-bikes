import { useMemo, useState } from "react";
import SEO from "../components/SEO";
import VehicleFilters from "../components/VehicleFilters";
import VehicleGrid from "../components/VehicleGrid";
import bikes from "../utils/bike";

const Bikes = () => {
  const [search, setSearch] = useState("");

  const filteredBikes = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return bikes;

    return bikes.filter(
      (bike) =>
        bike.name.toLowerCase().includes(query) ||
        bike.brand.toLowerCase().includes(query) ||
        bike.model.toLowerCase().includes(query)
    );
  }, [search]);

  const handleReset = () => {
    setSearch("");
  };

  return (
    <>
      <SEO
        title="Second Hand Bikes in Kumbakonam | Explore Our Bikes | RMK Cars & Bikes"
        description="Browse quality pre-owned and used bikes in Kumbakonam at RMK Cars & Bikes. Search by bike name or brand with direct enquiry support."
      />

      {/* Page Header */}
      <section className="bg-[#00132D] text-white py-12 sm:py-16 border-b border-[#071D40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0969F5]/20 border border-[#0969F5]/40 text-[#A7C8FF] text-xs font-bold uppercase tracking-wider mb-3">
            Pre-Owned Two-Wheelers
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Explore Our Bikes
          </h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm sm:text-base">
            Discover quality pre-owned bikes and find the perfect ride for your needs.
          </p>
        </div>
      </section>

      {/* Search & Grid */}
      <section className="py-8 sm:py-14 bg-[#F4F8FF] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <VehicleFilters
            type="bike"
            search={search}
            onSearchChange={setSearch}
            onReset={handleReset}
            totalCount={filteredBikes.length}
          />

          <VehicleGrid
            vehicles={filteredBikes}
            type="bike"
            onResetFilters={handleReset}
          />
        </div>
      </section>
    </>
  );
};

export default Bikes;
