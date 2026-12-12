import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import SEO from "../components/SEO";

const NotFound = () => {
  return (
    <>
      <SEO
        title="404 - Page Not Found | RMK Cars & Bikes"
        description="The page you requested could not be found on RMK Cars & Bikes."
      />
      <section className="min-h-[68vh] bg-[#F4F8FF] flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-10 text-center shadow-xs">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E8F1FF] text-[#0969F5] font-display font-extrabold text-sm mb-4">
            404 Error
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#00132D] mb-3">
            Page Not Found
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mb-8">
            Sorry, the page you are looking for doesn&apos;t exist or may have been moved. Explore
            our pre-owned bikes and cars or return to the homepage.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0969F5] text-white font-semibold text-sm hover:bg-[#0755C9] transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Go to Home</span>
            </Link>
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 text-[#00132D] font-semibold text-sm hover:border-[#0969F5] hover:text-[#0969F5] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Browse Vehicles</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
