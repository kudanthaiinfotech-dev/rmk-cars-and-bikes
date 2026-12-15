import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bike,
  Car,
  RefreshCw,
  Landmark,
  FileCheck2,
  ShieldCheck,
  Award,
  Handshake,
  PhoneCall,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import SEO from "../components/SEO";
import HeroSlider from "../components/HeroSlider";
import Logo from "../components/Logo";
import ServiceCard from "../components/ServiceCard";
import VehicleCard from "../components/VehicleCard";
import CallButton from "../components/CallButton";
import Testimonial from "../components/Testimonial";
import FAQ from "../components/FAQ";
import { fetchFeaturedVehicles } from "../services/vehicleService";
import { isSupabaseConfigured } from "../lib/supabase";

const services = [
  {
    icon: Bike,
    title: "Second-Hand Bike Sales",
    description:
      "Well-maintained pre-owned motorcycles and scooters across commuter, cruiser, and sport segments.",
  },
  {
    icon: Car,
    title: "Second-Hand Car Sales",
    description:
      "Quality pre-owned hatchbacks, sedans, and SUVs inspected for everyday reliability and comfort.",
  },
  {
    icon: RefreshCw,
    title: "Vehicle Buying & Selling",
    description:
      "Transparent consultancy support whether you are looking to buy a pre-owned vehicle or sell your existing one.",
  },
  {
    icon: Landmark,
    title: "Vehicle Finance Assistance",
    description:
      "Guided support for pre-owned vehicle loan options and documentation to simplify your purchase.",
  },
  {
    icon: FileCheck2,
    title: "RTO Related Services",
    description:
      "End-to-end assistance with ownership transfer and RTO paperwork for a hassle-free handover.",
  },
];

const whyChoosePoints = [
  {
    icon: ShieldCheck,
    title: "Trusted Vehicle Consultancy",
    description: "Honest guidance tailored to your budget and daily commuting or family travel needs.",
  },
  {
    icon: Award,
    title: "Quality Pre-Owned Vehicles",
    description: "Carefully selected bikes and cars with clear specifications and transparent pricing.",
  },
  {
    icon: Handshake,
    title: "Customer-Friendly Assistance",
    description: "Personal attention from enquiry to vehicle selection and final delivery.",
  },
  {
    icon: Landmark,
    title: "Finance Support",
    description: "Helpful coordination for vehicle finance options suited to eligible buyers.",
  },
  {
    icon: FileCheck2,
    title: "RTO Service Assistance",
    description: "Smooth documentation support for name transfer and related RTO formalities.",
  },
  {
    icon: PhoneCall,
    title: "Convenient Enquiry Process",
    description: "Quick direct phone call and WhatsApp support to check availability and negotiate deals.",
  },
];

const steps = [
  {
    step: "01",
    title: "Browse Available Vehicles",
    description: "Explore our curated collection of second-hand bikes and cars online.",
  },
  {
    step: "02",
    title: "Select Your Preferred Vehicle",
    description: "Compare specifications, year, kilometers, and pricing on detail pages.",
  },
  {
    step: "03",
    title: "Contact RMK for Enquiry",
    description: "Call or message us directly to discuss the vehicle and negotiate the best deal.",
  },
  {
    step: "04",
    title: "Get Assistance & Complete Purchase",
    description: "Complete finance, RTO paperwork, and drive home with confidence.",
  },
];

const Home = () => {
  const [featuredBikes, setFeaturedBikes] = useState([]);
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loadingVehicles, setLoadingVehicles] = useState(isSupabaseConfigured);

  useEffect(() => {
    let active = true;
    if (!isSupabaseConfigured) {
      return;
    }

    const loadFeatured = async () => {
      try {
        const { bikes, cars } = await fetchFeaturedVehicles();
        if (active) {
          setFeaturedBikes(bikes);
          setFeaturedCars(cars);
        }
      } catch (err) {
        console.error("Failed to load featured vehicles:", err.message);
      } finally {
        if (active) setLoadingVehicles(false);
      }
    };

    loadFeatured();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SEO
        title="RMK Cars & Bikes | Pre-Owned Bikes & Cars Consultancy in Kumbakonam"
        description="Explore quality second-hand bikes and cars in Kumbakonam, Tamil Nadu with vehicle finance assistance and RTO services at RMK Cars & Bikes."
      />

      {/* Section 1: Hero Image Slider */}
      <HeroSlider />

      {/* Section 2: Introduction About RMK */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-5">
              <div className="bg-[#00132D] rounded-2xl p-8 sm:p-10 text-white shadow-md relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-[#0969F5]/20 blur-2xl" />
                <Logo variant="dark" className="mb-6" />
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Serving Kumbakonam and nearby areas with reliable pre-owned two-wheelers,
                  four-wheelers, finance coordination, and RTO documentation support.
                </p>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0969F5] shrink-0" />
                    <span>Pre-Owned Bikes &amp; Cars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0969F5] shrink-0" />
                    <span>Vehicle Buying &amp; Selling Support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0969F5] shrink-0" />
                    <span>Finance &amp; RTO Assistance</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider">
                Welcome to RMK Cars &amp; Bikes
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D] leading-tight">
                Your Trusted Vehicle Consultancy in Kumbakonam
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                RMK Cars &amp; Bikes is a dedicated vehicle consultancy based in Kumbakonam, Tamil
                Nadu. We help individuals and families find dependable second-hand bikes and cars
                that match their requirements and budget.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Beyond vehicle sales, our team supports you through buying and selling assistance,
                vehicle finance coordination, and RTO-related services so your ownership experience
                remains straightforward and transparent.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0969F5] text-white font-semibold text-sm hover:bg-[#0755C9] transition-colors shadow-xs"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 3: Our Services */}
      <section className="py-16 sm:py-20 bg-[#F4F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
              What We Offer
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
              Our Services
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Comprehensive pre-owned vehicle consultancy services in Kumbakonam under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Featured Bikes */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
                Two-Wheeler Collection
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
                Featured Bikes
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Popular second-hand bikes in Kumbakonam ready for inspection and test enquiry.
              </p>
            </div>
            <Link
              to="/bikes"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0969F5] text-[#0969F5] font-semibold text-sm hover:bg-[#0969F5] hover:text-white transition-colors self-start sm:self-auto"
            >
              <span>View All Bikes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingVehicles ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-96 rounded-xl bg-slate-100 animate-pulse" />
              ))}
            </div>
          ) : featuredBikes.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F4F8FF] p-8 text-center text-sm text-slate-600">
              Explore our full bike collection on the{" "}
              <Link to="/bikes" className="text-[#0969F5] font-semibold underline">
                Bikes page
              </Link>
              .
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBikes.map((bike) => (
                <VehicleCard key={bike.id} vehicle={bike} type="bike" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Featured Cars */}
      <section className="py-16 sm:py-20 bg-[#F4F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
                Four-Wheeler Collection
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
                Featured Cars
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base">
                Quality pre-owned cars in Kumbakonam with transparent pricing and consultancy support.
              </p>
            </div>
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0969F5] text-[#0969F5] font-semibold text-sm hover:bg-[#0969F5] hover:text-white transition-colors self-start sm:self-auto"
            >
              <span>View All Cars</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loadingVehicles ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-96 rounded-xl bg-white animate-pulse" />
              ))}
            </div>
          ) : featuredCars.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              Explore our full car collection on the{" "}
              <Link to="/cars" className="text-[#0969F5] font-semibold underline">
                Cars page
              </Link>
              .
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCars.map((car) => (
                <VehicleCard key={car.id} vehicle={car} type="car" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 6: Why Choose RMK? */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
              Why RMK Cars &amp; Bikes
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
              Why Choose RMK?
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Built on straightforward communication, practical support, and customer convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoosePoints.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="p-6 rounded-xl border border-slate-200/90 bg-white hover:border-[#0969F5]/40 hover:shadow-md transition-all"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#00132D] mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{point.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: How It Works */}
      <section className="py-16 sm:py-20 bg-[#F4F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
              Simple Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
              How It Works
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Four straightforward steps to find and purchase your next pre-owned vehicle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item) => (
              <div
                key={item.step}
                className="relative bg-white rounded-xl border border-slate-200/90 p-6 shadow-xs"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0969F5] text-white font-display font-extrabold text-sm mb-4">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#00132D] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Call To Action */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[#00132D] via-[#071D40] to-[#0969F5] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Looking for Your Next Vehicle?
          </h2>
          <p className="text-slate-200 text-base sm:text-lg mt-4 max-w-2xl mx-auto">
            Find the right pre-owned bike or car with assistance from RMK Cars &amp; Bikes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <CallButton label="Call Now" variant="white" size="lg" />
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-colors"
            >
              <span>Explore Vehicles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 9: Customer Testimonials */}
      <Testimonial />

      {/* Section 10: FAQ Section */}
      <FAQ />
    </>
  );
};

export default Home;
