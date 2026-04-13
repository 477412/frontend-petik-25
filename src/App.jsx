import { Route, Routes } from "react-router-dom";
import "./App.css";
import "./Components/MyNavbar/MyNavbar.jsx";
import Kategori from "./Pages/Kategori/Kategori.jsx";
import DashboardLayout from "./Pages/DashboardLayout/DashboardLayout.jsx";
import AddKategori from "./Pages/Kategori/AddKategori.jsx";
import Produk from "./Pages/Produk/Produk.jsx";
import EditKategori from "./Pages/Kategori/EditKategori.jsx";
import AddProduk from "./Pages/Produk/AddProduk.jsx";
import EditProduk from "./Pages/Produk/EditProduk.jsx";
import Pesanan from "./Pages/Pesanan/Pesanan.jsx";
import Pelanggan from "./Pages/Pelanggan/Pelanggan.jsx";
import Kartu from "./Pages/Kartu/Kartu.jsx";
import Dashboard from "./Pages/Dashboard/Dashboard.jsx";


import Users from "./Pages/Users/Users.jsx";
import AddUsers from "./Pages/Users/AddUsers.jsx";
import Login from "./Pages/Login/Login.jsx";
import LandingPage from "./Pages/LandingPage/LandingPage.jsx";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />

          {/* pesanan */}
          <Route path="/dashboard/pesanan" element={<Pesanan />} />
          <Route path="/dashboard/pesanan/add" element={<h1>Tambah Pesanan</h1>} />
          <Route path="/dashboard/pesanan/edit/:uuid" element={<h1>Edit Pesanan</h1>} />



          {/* produk */}
          <Route path="/dashboard/produk" element={<Produk />} />
          <Route path="/dashboard/produk/add" element={<AddProduk />} />
          <Route path="/dashboard/produk/edit/:uuid" element={<EditProduk />} />

          {/* jenis produk */}
          <Route path="/dashboard/kategori" element={<Kategori />} />
          <Route path="/dashboard/kategori/add" element={<AddKategori />} />
          <Route
            path="/dashboard/kategori/edit/:uuid"
            element={<EditKategori />}
          />

          {/* pelanggan */}
          <Route path="/dashboard/pelanggan" element={<Pelanggan />} />
          <Route path="/dashboard/pelanggan/add" element={<h1>Tambah Pelanggan</h1>} />
          <Route path="/dashboard/pelanggan/edit/:uuid" element={<h1>Edit Pelanggan</h1>} />


          {/* kartu */}
          <Route path="/dashboard/kartu" element={<Kartu />} />
          <Route path="/dashboard/kartu/add" element={<h1>Tambah Kartu</h1>} />
          <Route path="/dashboard/kartu/edit/:uuid" element={<h1>Edit Kartu</h1>} />



          {/* users */}
          <Route path="/dashboard/users" element={<Users />} />
          <Route path="/dashboard/users/add" element={<AddUsers />} />

          {/* history */}
          <Route path="/dashboard/history" element={<h1>history</h1>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
