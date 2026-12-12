import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/banners/hero-sales.jpg",
    alt: "Pre-owned cars and bikes at RMK Cars & Bikes Kumbakonam",
    eyebrow: "RMK Cars & Bikes • Kumbakonam",
    headline: "Find Your Perfect Ride",
    description: "Explore quality pre-owned bikes and cars at the right price.",
    primaryCta: { label: "Explore Bikes", to: "/bikes" },
    secondaryCta: { label: "Explore Cars", to: "/cars" },
  },
  {
    id: 2,
    image: "/images/banners/hero-cars.jpg",
    alt: "Quality pre-owned cars showroom at RMK Cars & Bikes",
    eyebrow: "Pre-Owned Car Collection",
    headline: "Your Dream Car Is Waiting",
    description: "Discover quality pre-owned cars with trusted consultancy support.",
    primaryCta: { label: "Browse Cars", to: "/cars" },
  },
  {
    id: 3,
    image: "/images/banners/hero-finance.jpg",
    alt: "Vehicle finance and RTO services at RMK Cars & Bikes",
    eyebrow: "Complete Vehicle Consultancy",
    headline: "Easy Finance & RTO Services",
    description: "Get assistance with vehicle finance and RTO-related services.",
    primaryCta: { label: "Contact Us", to: "/contact" },
  },
];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(goToNext, 5500);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  const currentSlide = slides[currentIndex];

  return (
    <section
      className="relative w-full h-[500px] sm:h-[560px] lg:h-[620px] overflow-hidden bg-[#00132D]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured Highlights"
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
          aria-hidden={index !== currentIndex}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover object-center"
            loading={index === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#00132D]/92 via-[#00132D]/70 to-[#00132D]/25" />
        </div>
      ))}

      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl space-y-5 text-white">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-[#0969F5]/20 border border-[#0969F5]/50 text-[#A7C8FF] text-xs font-semibold uppercase tracking-wider">
            {currentSlide.eyebrow}
          </span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            {currentSlide.headline}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
            {currentSlide.description}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={currentSlide.primaryCta.to}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0969F5] text-white font-semibold text-sm sm:text-base hover:bg-[#0755C9] transition-colors shadow-md"
            >
              <span>{currentSlide.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {currentSlide.secondaryCta && (
              <Link
                to={currentSlide.secondaryCta.to}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-[#00132D] font-semibold text-sm sm:text-base hover:bg-[#E8F1FF] transition-colors shadow-md"
              >
                <span>{currentSlide.secondaryCta.label}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={() => {
          setIsPaused(true);
          goToPrev();
        }}
        aria-label="Previous slide"
        className="hidden sm:inline-flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 items-center justify-center w-11 h-11 rounded-full bg-[#00132D]/60 text-white border border-white/20 hover:bg-[#0969F5] transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => {
          setIsPaused(true);
          goToNext();
        }}
        aria-label="Next slide"
        className="hidden sm:inline-flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 items-center justify-center w-11 h-11 rounded-full bg-[#00132D]/60 text-white border border-white/20 hover:bg-[#0969F5] transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => {
              setIsPaused(true);
              setCurrentIndex(idx);
            }}
            aria-label={`Go to slide ${idx + 1}`}
            aria-current={idx === currentIndex ? "true" : "false"}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex
                ? "w-8 bg-[#0969F5]"
                : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
