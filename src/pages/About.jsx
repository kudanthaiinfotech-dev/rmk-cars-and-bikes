import { Link } from "react-router-dom";
import {
  Bike,
  Car,
  RefreshCw,
  Landmark,
  FileCheck2,
  Target,
  Eye,
  ShieldCheck,
  Handshake,
  PhoneCall,
  ArrowRight,
} from "lucide-react";
import SEO from "../components/SEO";
import ServiceCard from "../components/ServiceCard";
import CallButton from "../components/CallButton";

const whatWeDo = [
  {
    icon: Bike,
    title: "Second-Hand Bike Sales",
    description:
      "Pre-owned motorcycles and scooters selected for reliable daily commuting and weekend riding.",
  },
  {
    icon: Car,
    title: "Second-Hand Car Sales",
    description:
      "Pre-owned hatchbacks, sedans, and SUVs suited for families and professionals.",
  },
  {
    icon: RefreshCw,
    title: "Vehicle Buying & Selling",
    description:
      "Consultancy assistance connecting genuine buyers and sellers with fair, transparent guidance.",
  },
  {
    icon: Landmark,
    title: "Vehicle Finance Assistance",
    description:
      "Support with pre-owned vehicle finance applications and required documentation.",
  },
  {
    icon: FileCheck2,
    title: "RTO Related Services",
    description:
      "Practical assistance with RC ownership transfer and related RTO formalities.",
  },
];

const advantages = [
  {
    icon: ShieldCheck,
    title: "Transparent Consultancy",
    description: "Clear vehicle details and honest communication without hidden surprises.",
  },
  {
    icon: Handshake,
    title: "Customer-First Approach",
    description: "Friendly support tailored to your budget, preferences, and requirements.",
  },
  {
    icon: Landmark,
    title: "Finance & RTO Guidance",
    description: "End-to-end help with vehicle loan coordination and RTO paperwork.",
  },
  {
    icon: PhoneCall,
    title: "Direct Accessibility",
    description: "Reach our team directly via phone or WhatsApp for quick answers and negotiations.",
  },
];

const About = () => {
  return (
    <>
      <SEO
        title="About Us | RMK Cars & Bikes – Kumbakonam Vehicle Consultancy"
        description="Learn about RMK Cars & Bikes, a vehicle consultancy in Kumbakonam offering pre-owned bikes, cars, finance assistance, and RTO services."
      />

      {/* Header */}
      <section className="bg-[#00132D] text-white py-14 sm:py-16 border-b border-[#071D40]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#0969F5]/20 border border-[#0969F5]/40 text-[#A7C8FF] text-xs font-bold uppercase tracking-wider mb-3">
            About RMK Cars &amp; Bikes
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Your Vehicle Consultancy in Kumbakonam
          </h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm sm:text-base">
            Helping customers find suitable pre-owned bikes and cars with dedicated buying,
            selling, finance, and RTO support.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
                Dedicated Pre-Owned Vehicle Support in Kumbakonam
              </h2>
              <p className="text-slate-600 leading-relaxed">
                RMK Cars &amp; Bikes is a vehicle consultancy based in Kumbakonam, Tamil Nadu,
                focused on making pre-owned two-wheeler and four-wheeler transactions clear and
                convenient for local customers.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Whether you are purchasing your first bike, upgrading to a family car, selling an
                existing vehicle, or seeking guidance with vehicle finance and RTO documentation, our
                goal is to provide dependable, customer-friendly assistance at every step.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <CallButton label="Call Now" variant="primary" size="md" />
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#0969F5] text-[#0969F5] text-sm font-semibold hover:bg-[#E8F1FF] transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-[16/10] bg-[#F4F8FF]">
                <img
                  src="/images/banners/hero-sales.jpg"
                  alt="RMK Cars & Bikes Showroom Consultancy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-[#F4F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-8 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#00132D] mb-3">
                Our Mission
              </h2>
              <p className="text-slate-600 leading-relaxed">
                &ldquo;To help customers find suitable pre-owned vehicles through a transparent,
                convenient, and customer-friendly experience.&rdquo;
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/90 p-8 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#00132D] mb-3">
                Our Vision
              </h2>
              <p className="text-slate-600 leading-relaxed">
                &ldquo;To become a trusted vehicle consultancy for customers in Kumbakonam and
                surrounding areas.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
              What We Do
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
              Consultancy Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {whatWeDo.map((service) => (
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

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 bg-[#F4F8FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8F1FF] text-[#0969F5] text-xs font-bold uppercase tracking-wider mb-3">
              Why Choose Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D]">
              Why Choose RMK Cars &amp; Bikes?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="bg-white rounded-xl border border-slate-200/90 p-6 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#E8F1FF] text-[#0969F5] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#00132D] mb-2">
                    {adv.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
