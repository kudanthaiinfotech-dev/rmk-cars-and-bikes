import { Navigate, useLocation } from "react-router-dom";
import { Loader2, ShieldAlert } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const ProtectedAdminRoute = ({ children }) => {
  const { isAuthenticated, isAdmin, loading, signOut } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F8FF] flex flex-col items-center justify-center p-4">
        <Loader2 className="w-9 h-9 text-[#0969F5] animate-spin mb-3" />
        <p className="text-sm font-semibold text-[#00132D]">Verifying admin session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#F4F8FF] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#00132D] mb-2">
            Unauthorized Access
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Your account does not have administrator permissions for RMK Cars &amp; Bikes.
          </p>
          <button
            type="button"
            onClick={() => signOut()}
            className="w-full py-2.5 px-4 rounded-lg bg-[#0969F5] text-white font-semibold text-sm hover:bg-[#0755C9] transition-colors cursor-pointer"
          >
            Sign Out &amp; Return to Login
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedAdminRoute;
