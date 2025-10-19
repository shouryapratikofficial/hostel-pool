// src/App.jsx (modifications)
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";
import Dashboard from "./pages/Dashboard";
import Landing from "./pages/Landing";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Loans from "./pages/Loans";
import LoanManagement from "./pages/admin/LoanManagement";
import UserList from "./pages/admin/UserList";
import ProfitPool from "./pages/admin/ProfitPool";
import Contributions from "./pages/Contributions";
import TransactionHistory from "./pages/Profit";
import MainLayout from "./components/MainLayout";
import Notifications from "./pages/Notifications"; // NEW: Import the new component
import AdminSettings from "./pages/admin/AdminSettings";
import { Toaster } from 'react-hot-toast'; // 1. Import Toaster
import VerifyOtp from "./pages/VerifyOtp";
function App() {
  return (
    <Router>

      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();
  const noNavbarRoutes = ["/"];
  const hideNavbar = noNavbarRoutes.includes(location.pathname);
//ui below
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/contributions" element={<Contributions />} />
            <Route path="/loans" element={<Loans />} />
            <Route path="/profit" element={<TransactionHistory />} />
            <Route path="/notifications" element={<Notifications />} /> {/* NEW: Add new route */}
          </Route>
        </Route>

        <Route element={<AdminRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/loans" element={<LoanManagement />} />
            <Route path="/admin/users" element={<UserList />} />
            <Route path="/admin/profit" element={<ProfitPool />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
