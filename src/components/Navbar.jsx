import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import CallButton from "./CallButton";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Bikes", to: "/bikes" },
  { label: "Cars", to: "/cars" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? "text-[#0969F5]"
        : "text-[#18243A] hover:text-[#0969F5]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block px-4 py-3 rounded-lg text-sm font-semibold transition-colors duration-150 ${
      isActive
        ? "bg-[#E8F1FF] text-[#0969F5]"
        : "text-[#18243A] hover:bg-[#F4F8FF] hover:text-[#0969F5]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0969F5] rounded-lg"
            aria-label="RMK Cars & Bikes Home"
          >
            <Logo variant="light" />
          </Link>

          <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute left-3 right-3 -bottom-0.5 h-0.5 bg-[#0969F5] rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <CallButton label="Call Now" variant="primary" size="md" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-[#00132D] hover:bg-[#F4F8FF] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-md">
          <nav className="space-y-1" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={mobileLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            <CallButton label="Call Now" variant="primary" size="md" className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
