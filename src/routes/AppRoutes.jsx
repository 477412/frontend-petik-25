import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "../pages/LandingPage/LandingPage.jsx";
import Login from "../pages/Login/Login.jsx";
import Checkout from "../pages/Checkout/Checkout.jsx";
import CheckoutSelesai from "../pages/Checkout/CheckoutSelesai.jsx";
import DashboardLayout from "../pages/DashboardLayout/DashboardLayout.jsx";
import Dashboard from "../pages/Dashboard/Dashboard.jsx";
import Pesanan from "../pages/Pesanan/Pesanan.jsx";
import History from "../pages/History/History.jsx";
import AdminPage from "../pages/AdminPage.jsx";
import Produk from "../pages/Produk/Produk.jsx";
import AddProduk from "../pages/Produk/AddProduk.jsx";
import Tentang from "../pages/Tentang/Tentang.jsx";
import Kontak from "../pages/Kontak/Kontak.jsx";
import Register from "../pages/Register/Register.jsx";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/checkout/:uuid" element={<Checkout />} />
        <Route path="/checkout/selesai" element={<CheckoutSelesai />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/kontak" element={<Kontak />} />

        {/* Dashboard Routes with Nested Layout */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          {/* Pesanan Management */}
          <Route path="pesanan" element={<Pesanan />} />

          {/* History Management */}
          <Route path="history" element={<History />} />

          {/* Produk Management */}
          <Route path="produk" element={<Produk />} />
          <Route path="produk/add" element={<AddProduk />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </BrowserRouter>
  );
}
