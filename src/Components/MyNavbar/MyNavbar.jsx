import { useEffect, useState } from "react";
import {jwtDecode } from "jwt-decode";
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
    <ul className="navbar">
      <li>
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Cari kategori..."
          value={search || ""}
          onChange={(e) => setSearch(e.target.value)}
        />
      </li>

      <li>{username || "Loading..."}</li>

      <li>Profile</li>

      <li>
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </li>
    </ul>
  );
};

export default MyNavbar;