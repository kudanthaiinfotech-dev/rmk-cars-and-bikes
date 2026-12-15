import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Gauge, Fuel, ArrowRight, Phone, ImageOff } from "lucide-react";
import { formatPrice, getPhoneHref } from "../utils/config";

const VehicleCard = ({ vehicle, type = "bike" }) => {
  const isSold = vehicle.availability === "sold" || vehicle.status === "sold";
  const detailPath = type === "car" ? `/cars/${vehicle.slug}` : `/bikes/${vehicle.slug}`;
  const mainImage = vehicle.primaryImage || vehicle.images?.[0] || "";
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg hover:border-[#0969F5]/35 transition-all duration-250 flex flex-col">
      {/* Image */}
      <Link to={detailPath} className="relative block aspect-[4/3] bg-[#F4F8FF] overflow-hidden">
        {mainImage && !imgError ? (
          <img
            src={mainImage}
            alt={`${vehicle.brand} ${vehicle.name} ${vehicle.model}`}
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              isSold ? "opacity-75 grayscale-[20%]" : ""
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-1.5">
            <ImageOff className="w-8 h-8" />
            <span className="text-xs font-medium">No Image</span>
          </div>
        )}
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-xs ${
            isSold
              ? "bg-slate-900/85 text-white"
              : "bg-[#0969F5] text-white"
          }`}
        >
          {isSold ? "Sold" : "Available"}
        </span>
      </Link>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0969F5]">
            {vehicle.brand}
          </p>
          <Link to={detailPath} className="block mt-0.5">
            <h3 className="font-display text-lg font-bold text-[#00132D] group-hover:text-[#0969F5] transition-colors line-clamp-1">
              {vehicle.name} {vehicle.model}
            </h3>
          </Link>
        </div>

        {/* Key Meta */}
        <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-lg bg-[#F4F8FF] text-xs text-slate-700 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#0969F5] shrink-0" />
            <span className="truncate">{vehicle.manufacturingYear}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-[#0969F5] shrink-0" />
            <span className="truncate">{vehicle.kilometersDriven.toLocaleString("en-IN")} km</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-3.5 h-3.5 text-[#0969F5] shrink-0" />
            <span className="truncate">{vehicle.fuelType}</span>
          </div>
        </div>

        {/* Price & Required Negotiation Tagline */}
        <div className="mt-auto mb-4">
          <p className="font-display text-2xl font-extrabold text-[#00132D] tracking-tight">
            {formatPrice(vehicle.price)}
          </p>
          <p className="text-xs font-semibold text-[#0969F5] mt-0.5">
            Price Negotiable – Best Deals Available!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
          <Link
            to={detailPath}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-300 text-[#00132D] text-xs sm:text-sm font-semibold hover:border-[#0969F5] hover:text-[#0969F5] hover:bg-[#F4F8FF] transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {isSold ? (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-slate-200 text-slate-500 text-xs sm:text-sm font-semibold cursor-not-allowed"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Sold Out</span>
            </button>
          ) : (
            <a
              href={getPhoneHref()}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#0969F5] text-white text-xs sm:text-sm font-semibold hover:bg-[#0755C9] transition-colors shadow-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Enquiry Now</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default VehicleCard;
