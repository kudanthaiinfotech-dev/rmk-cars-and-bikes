import { Search, X } from "lucide-react";

const VehicleFilters = ({
  type = "bike",
  search,
  onSearchChange,
  onReset,
  totalCount,
}) => {
  const label = type === "car" ? "Cars" : "Bikes";

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 p-3 sm:p-4 shadow-xs mb-6">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="vehicle-search"
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${type === "car" ? "car name or brand (e.g. Swift, Hyundai)..." : "bike name or brand (e.g. Classic 350, Yamaha)..."}`}
            aria-label={`Search ${label} by name or brand`}
            className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-slate-300 text-sm text-[#18243A] bg-[#F4F8FF]/50 focus:bg-white focus:outline-none focus:border-[#0969F5] focus:ring-2 focus:ring-[#0969F5]/15 transition-colors"
          />
          {search && (
            <button
              type="button"
              onClick={onReset}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-[#0969F5] hover:bg-[#E8F1FF] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <span className="shrink-0 px-3 py-2 rounded-lg bg-[#E8F1FF] text-[#0969F5] text-xs font-bold whitespace-nowrap">
          {totalCount} {totalCount === 1 ? (type === "car" ? "Car" : "Bike") : label}
        </span>
      </div>
    </div>
  );
};

export default VehicleFilters;
