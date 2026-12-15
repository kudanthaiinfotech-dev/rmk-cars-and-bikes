import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Bike,
  Car,
  PlusCircle,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import Logo from "../Logo";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { label: "Dashboard", to: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Bikes", to: "/admin/bikes", icon: Bike },
  { label: "Cars", to: "/admin/cars", icon: Car },
  { label: "Add Vehicle", to: "/admin/vehicles/add", icon: PlusCircle },
];

const SidebarContent = ({
  adminProfile,
  user,
  loggingOut,
  onClose,
  onLogout,
  linkClass,
}) => (
  <div className="flex flex-col h-full bg-white border-r border-slate-200/90">
    <div className="p-5 border-b border-slate-100 flex items-center justify-between">
      <Link to="/admin/dashboard" onClick={onClose}>
        <Logo variant="light" size="sm" />
      </Link>
      <button
        type="button"
        onClick={onClose}
        className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
        aria-label="Close menu"
      >
        <X className="w-5 h-5" />
      </button>
    </div>

    <div className="px-4 py-3">
      <div className="px-3 py-2 rounded-xl bg-[#F4F8FF] border border-[#E8F1FF] flex items-center gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#0969F5] shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#00132D] truncate">
            {adminProfile?.full_name || "RMK Administrator"}
          </p>
          <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
        </div>
      </div>
    </div>

    <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto" aria-label="Admin Navigation">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            className={linkClass}
            onClick={onClose}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>

    <div className="p-4 border-t border-slate-100 space-y-2">
      <Link
        to="/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-[#00132D] hover:border-[#0969F5] hover:text-[#0969F5] hover:bg-[#F4F8FF] transition-colors"
      >
        <ExternalLink className="w-3.5 h-3.5" />
        <span>View Public Website</span>
      </Link>
      <button
        type="button"
        onClick={onLogout}
        disabled={loggingOut}
        className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-50"
      >
        <LogOut className="w-3.5 h-3.5" />
        <span>{loggingOut ? "Signing Out..." : "Logout"}</span>
      </button>
    </div>
  </div>
);

const AdminLayout = ({ title, subtitle, actions, children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const { adminProfile, user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await signOut();
      navigate("/admin/login", { replace: true });
    } catch (err) {
      console.error("Logout failed:", err);
      setLoggingOut(false);
    }
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
      isActive
        ? "bg-[#0969F5] text-white shadow-xs"
        : "text-slate-600 hover:bg-[#F4F8FF] hover:text-[#0969F5]"
    }`;

  return (
    <div className="min-h-screen bg-[#F4F8FF] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        <SidebarContent
          adminProfile={adminProfile}
          user={user}
          loggingOut={loggingOut}
          onClose={() => setSidebarOpen(false)}
          onLogout={handleLogout}
          linkClass={linkClass}
        />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#00132D]/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-xl">
            <SidebarContent
              adminProfile={adminProfile}
              user={user}
              loggingOut={loggingOut}
              onClose={() => setSidebarOpen(false)}
              onLogout={handleLogout}
              linkClass={linkClass}
            />
          </aside>
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-slate-200 text-[#00132D] hover:bg-[#F4F8FF] cursor-pointer"
                aria-label="Open admin menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#00132D] truncate">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs sm:text-sm text-slate-500 truncate mt-0.5">{subtitle}</p>
                )}
              </div>
            </div>

            {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
