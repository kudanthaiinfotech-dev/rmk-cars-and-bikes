import { RotateCcw } from "lucide-react";
import VehicleCard from "./VehicleCard";

const VehicleGrid = ({ vehicles, type = "bike", onResetFilters }) => {
  if (!vehicles || vehicles.length === 0) {
    return (
      <div className="bg-[#F4F8FF] border border-[#E8F1FF] rounded-2xl p-10 text-center max-w-xl mx-auto my-8">
        <h3 className="font-display text-xl font-bold text-[#00132D] mb-2">
          No matching {type === "car" ? "cars" : "bikes"} found
        </h3>
        <p className="text-sm text-slate-600 mb-6">
          Try adjusting your search keywords, price range, or filter selections to see more
          available vehicles.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0969F5] text-white text-sm font-semibold hover:bg-[#0755C9] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} type={type} />
      ))}
    </div>
  );
};

export default VehicleGrid;
