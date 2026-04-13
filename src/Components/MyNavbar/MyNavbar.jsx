import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import "./MyNavbar.css";
import { useNavigate } from "react-router-dom";

const MyNavbar = ({ search, setSearch }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");

      // Cegah error kalau token tidak ada
      if (!token) {
        navigate("/login"); // opsional: langsung lempar ke login
        return;
      }

      const decoded = jwtDecode(token);

      // Pastikan ada username di token
      setUsername(decoded?.username || "User");
    } catch (error) {
      console.log("Token error:", error);
      navigate("/login"); // kalau token rusak
    }
  };

  useEffect(() => {
    getUserLogin();
  }, []);

  return (
    <div className="navbar">
      {/* Kiri */}
      <div className="nav-left">
        <div className="logo-box">P</div>
        <h2 className="logo-text">NiagaKu</h2>

        <div className="menu">
          <a href="#">Beranda</a>
          <a href="#">Produk</a>
          <a href="#">Tentang</a>
          <a href="#">Kontak</a>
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
