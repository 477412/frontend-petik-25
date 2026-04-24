import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import "./MyNavbar.css";
import { useNavigate } from "react-router-dom";

const MyNavbar = ({ search, setSearch }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        localStorage.removeItem("auth");
        navigate("/login");
        return;
      }

      const decoded = jwtDecode(token);
      if (!decoded || (!decoded.username && !decoded.name)) {
        throw new Error("Invalid token payload");
      }

      setUsername(decoded?.username || decoded?.name || "User");
      setRole(decoded?.role || "user");
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("auth");
      navigate("/login");
    }
  };

  useEffect(() => {
    getUserLogin();
  }, []);

  return (
    <div className="navbar">
      {/* Kiri */}
      <div className="nav-left">
        <div className="logo-box">☕</div>
        <h2 className="logo-text">Coffee App</h2>

        <div className="menu">
          <a href="/">Beranda</a>
          {role === "admin" && <a href="/dashboard/produk">Produk</a>}
          <a href="/tentang">Tentang</a>
          <a href="/kontak">Kontak</a>
          {role === "admin" && <a href="/admin">Admin</a>}
        </div>
      </div>

      {/* Tengah */}
      <input
        type="text"
        placeholder="Cari produk..."
        value={search || ""}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Kanan */}
      <div className="nav-right">
        <span>{username || "Loading..."}</span>
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default MyNavbar;
