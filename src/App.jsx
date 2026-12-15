import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import InstallPWA from "./components/InstallPWA";
import WhatsAppButton from "./components/WhatsAppButton";
import { AuthProvider } from "./context/AuthContext";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";

import Home from "./pages/Home";
import Bikes from "./pages/Bikes";
import BikeDetails from "./pages/BikeDetails";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminVehiclesList from "./pages/admin/AdminVehiclesList";
import AdminAddVehicle from "./pages/admin/AdminAddVehicle";
import AdminEditVehicle from "./pages/admin/AdminEditVehicle";

const PublicLayout = () => (
  <div className="min-h-screen flex flex-col bg-white text-[#18243A]">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <WhatsAppButton variant="floating" />
    <InstallPWA />
  </div>
);

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/bikes" element={<Bikes />} />
            <Route path="/bikes/:slug" element={<BikeDetails />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/cars/:slug" element={<CarDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/bikes"
            element={
              <ProtectedAdminRoute>
                <AdminVehiclesList key="bike" type="bike" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/cars"
            element={
              <ProtectedAdminRoute>
                <AdminVehiclesList key="car" type="car" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/vehicles/add"
            element={
              <ProtectedAdminRoute>
                <AdminAddVehicle />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/vehicles/edit/:id"
            element={
              <ProtectedAdminRoute>
                <AdminEditVehicle />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
