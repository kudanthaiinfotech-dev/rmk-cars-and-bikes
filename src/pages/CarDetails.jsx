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
  Users,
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

const CarDetails = () => {
  const { slug } = useParams();
  const [car, setCar] = useState(null);
  const [similarCars, setSimilarCars] = useState([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured) {
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);
        const [item, allCars] = await Promise.all([
          fetchPublicVehicleBySlug("car", slug),
          fetchPublicVehicles("car"),
        ]);

        if (active) {
          setCar(item);
          if (item) {
            setSimilarCars(
              allCars
                .filter((c) => c.slug !== item.slug && c.availability === "available")
                .slice(0, 3)
            );
          }
        }
      } catch (err) {
        console.error("Failed to load car details:", err.message);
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
        <p className="text-sm font-medium text-slate-600">Loading car details...</p>
      </section>
    );
  }

  if (!car) {
    return (
      <section className="py-20 bg-[#F4F8FF] min-h-[60vh] flex items-center">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h1 className="font-display text-3xl font-extrabold text-[#00132D] mb-3">
            Car Not Found
          </h1>
          <p className="text-slate-600 mb-6">
            The car listing you are looking for may have been removed or the link is incorrect.
          </p>
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0969F5] text-white font-semibold text-sm hover:bg-[#0755C9] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Cars</span>
          </Link>
        </div>
      </section>
    );
  }

  const isSold = car.availability === "sold";

  const specs = [
    { icon: Calendar, label: "Manufacturing Year", value: car.manufacturingYear },
    ...(car.registrationYear
      ? [{ icon: Calendar, label: "Registration Year", value: car.registrationYear }]
      : []),
    { icon: Gauge, label: "Kilometers Driven", value: `${car.kilometersDriven.toLocaleString("en-IN")} km` },
    { icon: Fuel, label: "Fuel Type", value: car.fuelType },
    { icon: Settings2, label: "Transmission", value: car.transmission },
    { icon: Cpu, label: "Engine Capacity", value: car.engineCapacity || "—" },
    { icon: Palette, label: "Color", value: car.color || "—" },
    { icon: UserCheck, label: "Ownership", value: car.ownership },
    { icon: ShieldCheck, label: "Condition", value: car.condition },
    { icon: Users, label: "Seating Capacity", value: `${car.seatingCapacity || 5} Seater` },
    ...(car.showRegistrationNumber && car.registrationNumber
      ? [{ icon: Hash, label: "Registration No.", value: car.registrationNumber }]
      : []),
  ];

  return (
    <>
      <SEO
        title={`${car.brand} ${car.name} ${car.model} (${car.manufacturingYear}) | RMK Cars & Bikes`}
        description={`Pre-owned ${car.brand} ${car.name} ${car.model} (${car.manufacturingYear}) available at RMK Cars & Bikes, Kumbakonam.`}
      />

      <section className="bg-[#F4F8FF] py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0969F5] hover:text-[#0755C9]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Cars</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <VehicleGallery images={car.images} title={`${car.brand} ${car.name}`} />
            </div>

            {/* Info Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0969F5]">
                    {car.brand}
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
                  {car.name} {car.model}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Model Year: {car.manufacturingYear} &bull; {car.fuelType} &bull;{" "}
                  {car.transmission}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F4F8FF] border border-[#E8F1FF]">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  Displayed Price
                </p>
                <p className="font-display text-3xl font-extrabold text-[#00132D]">
                  {formatPrice(car.price)}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#0969F5] mt-1">
                  {car.negotiable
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
                    message={`Hello RMK Cars & Bikes, I am interested in the ${car.manufacturingYear} ${car.brand} ${car.name} ${car.model} listed at ${formatPrice(car.price)}.`}
                    size="lg"
                    className="w-full"
                  />
                )}
              </div>

              {/* Additional Info */}
              <div className="pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-600 space-y-1.5">
                <p>
                  <strong className="text-[#00132D]">Finance Support:</strong> Pre-owned car
                  finance assistance available for eligible buyers.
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
                  {car.description}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
                <h2 className="font-display text-xl font-bold text-[#00132D] mb-5">
                  Technical Specifications
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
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
              {car.features.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
                  <h2 className="font-display text-xl font-bold text-[#00132D] mb-4">
                    Key Features
                  </h2>
                  <ul className="space-y-3">
                    {car.features.map((feature) => (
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
                  Want to inspect this {car.brand} {car.name} in Kumbakonam? Call RMK Cars &amp;
                  Bikes directly to schedule a viewing and discuss pricing.
                </p>
                <CallButton label="Speak with Consultancy" variant="primary" size="md" />
              </div>
            </div>
          </div>

          {/* Similar Cars */}
          {similarCars.length > 0 && (
            <div className="mt-16">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#00132D] mb-6">
                Similar Available Cars
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarCars.map((item) => (
                  <VehicleCard key={item.id} vehicle={item} type="car" />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default CarDetails;
