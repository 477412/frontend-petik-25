import { NavLink } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./Sidebar.css";

const Sidebar = () => {
  const token = localStorage.getItem("token");
  let decoded = {};
  let role = "pelanggan"; // default role

  // Try decode token, jika error gunakan default role
  try {
    if (token) {
      decoded = jwtDecode(token);
      role = decoded?.role || "pelanggan";
    }
  } catch (error) {
    role = "pelanggan";
  }

  // Role determined silently

  const menuAdmin = [
    { to: "/dashboard", label: "📊 Dashboard" },
    { to: "/dashboard/pesanan", label: "📋 Pesanan" },
    { to: "/dashboard/produk", label: "📦 Produk" },
    { to: "/dashboard/history", label: "📜 History" },
  ];

  const menuPelanggan = [
    { to: "/dashboard", label: "📊 Dashboard" },
    { to: "/dashboard/pesanan", label: "🛒 Pesanan Saya" },
    { to: "/dashboard/history", label: "📜 Riwayat Order" },
  ];

  const menu = role === "pelanggan" ? menuPelanggan : menuAdmin;
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-box">☕</div>
        <h2 className="logo-text">Coffee App</h2>
      </div>
      <ul>
        {menu.map((menu) => (
          <li key={menu.to}>
            <NavLink
              to={menu.to}
              className={({ isActive }) => (isActive ? "active" : "menu")}
              end={menu.to === "/dashboard"} // hanya aktif untuk path /dashboard saja
            >
              {menu.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;

// <li>
//   <NavLink
//     to={"/dashboard"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     Dashboard
//   </NavLink>
// </li>
// <li>
//   <NavLink
//     to={"/dashboard/pesanan"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     Pesanan
//   </NavLink>
// </li>
// <li>
//   <NavLink
//     to={"/dashboard/produk"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     Produk
//   </NavLink>
// </li>
// <li>
//   <NavLink
//     to={"/dashboard/kategori"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     Kategori
//   </NavLink>
// </li>
// <li>
//   <NavLink
//     to={"/dashboard/pelanggan"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     Pelanggan
//   </NavLink>
// </li>
// <li>
//   <NavLink
//     to={"/dashboard/kartu"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     Kartu
//   </NavLink>
// </li>
// <li>
//   <NavLink
//     to={"/dashboard/users"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     User
//   </NavLink>
// </li>
// <li>
//   <NavLink
//     to={"/dashboard/history"}
//     className={({ isActive }) => (isActive ? "active" : "")}
//   >
//     History
//   </NavLink>
// </li>
