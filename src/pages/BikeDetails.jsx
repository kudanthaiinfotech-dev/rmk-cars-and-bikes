import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Gauge,
  Fuel,
  Settings2,
  Cpu,
  Palette,
  UserCheck,
  ShieldCheck,
  CheckCircle2,
  Hash,
  Loader2,
} from "lucide-react";
import SEO from "../components/SEO";
import VehicleGallery from "../components/VehicleGallery";
import VehicleCard from "../components/VehicleCard";
import CallButton from "../components/CallButton";
import WhatsAppButton from "../components/WhatsAppButton";
import {
  fetchPublicVehicleBySlug,
  fetchPublicVehicles,
} from "../services/vehicleService";
import { isSupabaseConfigured } from "../lib/supabase";
import { formatPrice } from "../utils/config";

const BikeDetails = () => {
  const { slug } = useParams();
  const [bike, setBike] = useState(null);
  const [similarBikes, setSimilarBikes] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured) {
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        const [item, allBikes] = await Promise.all([
          fetchPublicVehicleBySlug("bike", slug),
          fetchPublicVehicles("bike"),
        ]);

        if (active) {
          setBike(item);
          if (item) {
            setSimilarBikes(
              allBikes
                .filter((b) => b.slug !== item.slug && b.availability === "available")
                .slice(0, 3)
            );
          }
        }
      } catch (err) {
        console.error("Failed to load bike details:", err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="py-24 bg-[#F4F8FF] min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="w-9 h-9 text-[#0969F5] animate-spin mb-3" />
        <p className="text-sm font-medium text-slate-600">Loading bike details...</p>
      </section>
    );
  }

  if (!bike) {
    return (
      <section className="py-20 bg-[#F4F8FF] min-h-[60vh] flex items-center">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h1 className="font-display text-3xl font-extrabold text-[#00132D] mb-3">
            Bike Not Found
          </h1>
          <p className="text-slate-600 mb-6">
            The bike listing you are looking for may have been removed or the link is incorrect.
          </p>
          <Link
            to="/bikes"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0969F5] text-white font-semibold text-sm hover:bg-[#0755C9] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Bikes</span>
          </Link>
        </div>
      </section>
    );
  }

  const isSold = bike.availability === "sold";

  const specs = [
    { icon: Calendar, label: "Manufacturing Year", value: bike.manufacturingYear },
    ...(bike.registrationYear
      ? [{ icon: Calendar, label: "Registration Year", value: bike.registrationYear }]
      : []),
    { icon: Gauge, label: "Kilometers Driven", value: `${bike.kilometersDriven.toLocaleString("en-IN")} km` },
    { icon: Fuel, label: "Fuel Type", value: bike.fuelType },
    { icon: Settings2, label: "Transmission", value: bike.transmission },
    { icon: Cpu, label: "Engine Capacity", value: bike.engineCapacity || "—" },
    { icon: Palette, label: "Color", value: bike.color || "—" },
    { icon: UserCheck, label: "Ownership", value: bike.ownership },
    { icon: ShieldCheck, label: "Condition", value: bike.condition },
    ...(bike.showRegistrationNumber && bike.registrationNumber
      ? [{ icon: Hash, label: "Registration No.", value: bike.registrationNumber }]
      : []),
  ];

  return (
    <>
      <SEO
        title={`${bike.brand} ${bike.name} (${bike.manufacturingYear}) | RMK Cars & Bikes`}
        description={`Pre-owned ${bike.brand} ${bike.name} ${bike.model} (${bike.manufacturingYear}) available at RMK Cars & Bikes, Kumbakonam.`}
      />

      <section className="bg-[#F4F8FF] py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              to="/bikes"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0969F5] hover:text-[#0755C9]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Bikes</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <VehicleGallery images={bike.images} title={`${bike.brand} ${bike.name}`} />
            </div>

            {/* Info Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0969F5]">
                    {bike.brand}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      isSold ? "bg-slate-900 text-white" : "bg-[#E8F1FF] text-[#0969F5]"
                    }`}
                  >
                    {isSold ? "Sold" : "Available"}
                  </span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#00132D]">
                  {bike.name} {bike.model}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Model Year: {bike.manufacturingYear}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F4F8FF] border border-[#E8F1FF]">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Displayed Price
                </p>
                <p className="font-display text-3xl font-extrabold text-[#00132D]">
                  {formatPrice(bike.price)}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#0969F5] mt-1">
                  {bike.negotiable
                    ? "Price Negotiable – Best Deals Available!"
                    : "Best Deals Available – Contact RMK!"}
                </p>
              </div>

              {/* Enquiry Buttons */}
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <CallButton
                    label={isSold ? "Sold Out" : "Enquiry Now"}
                    variant="primary"
                    size="lg"
                    disabled={isSold}
                    className="w-full"
                  />
                  <CallButton
                    label="Call Now"
                    variant="dark"
                    size="lg"
                    disabled={isSold}
                    className="w-full"
                  />
                </div>
                {!isSold && (
                  <WhatsAppButton
                    label="Enquire on WhatsApp"
                    message={`Hello RMK Cars & Bikes, I am interested in the ${bike.manufacturingYear} ${bike.brand} ${bike.name} ${bike.model} listed at ${formatPrice(bike.price)}.`}
                    size="lg"
                    className="w-full"
                  />
                )}
              </div>

              {/* Additional Info */}
              <div className="pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-600 space-y-1.5">
                <p>
                  <strong className="text-[#00132D]">Finance Support:</strong> Vehicle finance
                  assistance available for eligible buyers.
                </p>
                <p>
                  <strong className="text-[#00132D]">RTO Assistance:</strong> Ownership transfer
                  and RTO paperwork guidance provided.
                </p>
              </div>
            </div>
          </div>

          {/* Specs, Description, Features */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10">
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
                <h2 className="font-display text-xl font-bold text-[#00132D] mb-4">
                  Vehicle Description
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {bike.description}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
                <h2 className="font-display text-xl font-bold text-[#00132D] mb-5">
                  Technical Specifications
                </h2>
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div
                        key={spec.label}
                        className="flex items-center gap-2.5 sm:gap-3 p-3 sm:p-3.5 rounded-xl bg-[#F4F8FF] min-w-0"
                      >
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-white text-[#0969F5] flex items-center justify-center shrink-0 shadow-2xs">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] sm:text-xs text-slate-500 truncate">{spec.label}</p>
                          <p className="text-xs sm:text-sm font-bold text-[#00132D] truncate">{spec.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              {bike.features.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
                  <h2 className="font-display text-xl font-bold text-[#00132D] mb-4">
                    Key Features
                  </h2>
                  <ul className="space-y-3">
                    {bike.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0969F5] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bg-[#00132D] text-white rounded-2xl p-6 sm:p-7">
                <h2 className="font-display text-xl font-bold mb-2">Additional Information</h2>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  Interested in inspecting this {bike.brand} {bike.name} in Kumbakonam? Call RMK
                  Cars &amp; Bikes directly to schedule a visit and discuss the best available deal.
                </p>
                <CallButton label="Speak with Consultancy" variant="primary" size="md" />
              </div>
            </div>
          </div>

          {/* Similar Bikes */}
          {similarBikes.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#00132D] mb-6">
                Similar Available Bikes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarBikes.map((item) => (
                  <VehicleCard key={item.id} vehicle={item} type="bike" />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BikeDetails;
