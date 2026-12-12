import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Logo from "./Logo";
import { businessInfo, getPhoneHref } from "../utils/config";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#00132D] text-slate-200 border-t border-[#071D40]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <Logo variant="dark" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your trusted vehicle consultancy in Kumbakonam, Tamil Nadu for quality pre-owned
              bikes and cars, transparent buying &amp; selling assistance, finance support, and RTO
              services.
            </p>
            {(businessInfo.instagram || businessInfo.facebook) && (
              <div className="flex items-center gap-3 pt-1">
                {businessInfo.instagram && (
                  <a
                    href={businessInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="RMK Cars & Bikes on Instagram"
                    className="w-9 h-9 rounded-lg bg-[#071D40] flex items-center justify-center text-slate-300 hover:bg-[#0969F5] hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                )}
                {businessInfo.facebook && (
                  <a
                    href={businessInfo.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="RMK Cars & Bikes on Facebook"
                    className="w-9 h-9 rounded-lg bg-[#071D40] flex items-center justify-center text-slate-300 hover:bg-[#0969F5] hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-bold text-base mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-[#0969F5] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/bikes" className="text-slate-300 hover:text-[#0969F5] transition-colors">
                  Pre-Owned Bikes
                </Link>
              </li>
              <li>
                <Link to="/cars" className="text-slate-300 hover:text-[#0969F5] transition-colors">
                  Pre-Owned Cars
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 hover:text-[#0969F5] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 hover:text-[#0969F5] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-display font-bold text-base mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/bikes" className="hover:text-[#0969F5] transition-colors">
                  Second-Hand Bike Sales
                </Link>
              </li>
              <li>
                <Link to="/cars" className="hover:text-[#0969F5] transition-colors">
                  Second-Hand Car Sales
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#0969F5] transition-colors">
                  Vehicle Buying &amp; Selling
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#0969F5] transition-colors">
                  Vehicle Finance Assistance
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#0969F5] transition-colors">
                  RTO Related Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-display font-bold text-base mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0969F5] shrink-0 mt-0.5" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0969F5] shrink-0" />
                <a href={getPhoneHref()} className="hover:text-white transition-colors">
                  {businessInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0969F5] shrink-0" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-white transition-colors break-all">
                  {businessInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0969F5] shrink-0 mt-0.5" />
                <span className="whitespace-pre-line">{businessInfo.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#071D40] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {businessInfo.name}. All rights reserved.
          </p>
          <p>Kumbakonam, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
