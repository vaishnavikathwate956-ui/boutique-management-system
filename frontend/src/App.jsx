
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

// Common Pages
import Home from "./pages/Home.jsx";
import RoleSelection from "./pages/RoleSelection.jsx";

// Customer Pages
import Login from "./pages/auth/Login.jsx";
import Register from "./pages/auth/Register.jsx";
import Dashboard from "./pages/customer/Dashboard.jsx";
import Services from "./pages/customer/Services.jsx";
import Measurements from "./pages/customer/Measurements.jsx";
import DesignPreferences from "./pages/customer/DesignPreferences.jsx";
import Orders from "./pages/customer/Orders.jsx";
import Payments from "./pages/customer/Payments.jsx";
import Profile from "./pages/customer/Profile.jsx";
import PlaceOrder from "./pages/customer/PlaceOrder.jsx";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminMeasurements from "./pages/admin/Measurements.jsx";
import ServicesOrders from "./pages/admin/ServicesOrders.jsx";
import AssignTailors from "./pages/admin/AssignTailors.jsx";
import Pricing from "./pages/admin/Pricing.jsx";
import OrderProgress from "./pages/admin/OrderProgress.jsx";

// Tailor Pages
import TailorLogin from "./pages/tailor/TailorLogin.jsx";
import TailorDashboard from "./pages/tailor/TailorDashboard.jsx";
import AssignedOrders from "./pages/tailor/AssignedOrders.jsx";

// Designer Pages
import DesignerLogin from "./pages/designer/DesignerLogin.jsx";
import DesignerDashboard from "./pages/designer/DesignerDashboard.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Common Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/select-role" element={<RoleSelection />} />

        {/* Customer Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<Services />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/measurements" element={<Measurements />} />
        <Route path="/design-preferences" element={<DesignPreferences />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/profile" element={<Profile />} />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/measurements" element={<AdminMeasurements />} />
        <Route path="/admin/services-orders" element={<ServicesOrders />} />
        <Route path="/admin/assign-tailors" element={<AssignTailors />} />
        <Route path="/admin/pricing" element={<Pricing />} />
        <Route path="/admin/order-progress" element={<OrderProgress />} />

        {/* Tailor Routes */}
        <Route path="/tailor/login" element={<TailorLogin />} />
        <Route path="/tailor/dashboard" element={<TailorDashboard />} />
        <Route path="/tailor/assigned-orders" element={<AssignedOrders />} />

        {/* Designer Routes */}
        <Route path="/designer/login" element={<DesignerLogin />} />
        <Route path="/designer/dashboard" element={<DesignerDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
