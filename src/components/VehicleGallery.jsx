import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

const AUTO_SLIDE_INTERVAL_MS = 4000;
const SWIPE_THRESHOLD_PX = 40;

const VehicleGallery = ({ images = [], title = "Vehicle" }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState({});
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const imageCount = images?.length || 0;
  const safeIndex = imageCount > 0 && activeIndex < imageCount ? activeIndex : 0;

  useEffect(() => {
    if (imageCount <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % imageCount);
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [imageCount, isPaused]);

  if (!images || imageCount === 0) {
    return (
      <div className="aspect-[4/3] rounded-2xl bg-[#F4F8FF] border border-slate-200 flex flex-col items-center justify-center text-slate-400 text-sm gap-2">
        <ImageOff className="w-8 h-8" />
        <span>No images available</span>
      </div>
    );
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + imageCount) % imageCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % imageCount);
  };

  const handleTouchStart = (e) => {
    if (imageCount <= 1) return;
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e) => {
    if (touchStartX.current === null) return;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) >= SWIPE_THRESHOLD_PX) {
        if (diff > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
    setIsPaused(false);
  };

  const currentUrl = images[safeIndex];

  return (
    <div
      className="space-y-3"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Image */}
      <div
        className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4F8FF] border border-slate-200/90 shadow-xs touch-pan-y select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {currentUrl && !failedUrls[currentUrl] ? (
          <img
            src={currentUrl}
            alt={`${title} - View ${safeIndex + 1}`}
            draggable={false}
            onError={() =>
              setFailedUrls((prev) => ({ ...prev, [currentUrl]: true }))
            }
            className="w-full h-full object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-sm gap-2">
            <ImageOff className="w-8 h-8" />
            <span>Image unavailable</span>
          </div>
        )}

        {imageCount > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#00132D]/70 text-white flex items-center justify-center hover:bg-[#0969F5] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#00132D]/70 text-white flex items-center justify-center hover:bg-[#0969F5] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-[#00132D]/75 text-white text-xs font-semibold">
              {safeIndex + 1} / {imageCount}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {imageCount > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select image ${idx + 1}`}
              className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                idx === safeIndex
                  ? "border-[#0969F5] ring-2 ring-[#0969F5]/20"
                  : "border-slate-200 opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default VehicleGallery;
