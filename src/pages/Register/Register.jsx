import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password || !confirmPassword) {
      alert("Semua field harus diisi!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Password dan Konfirmasi Password tidak cocok!");
      return;
    }

    if (password.length < 4) {
      alert("Password minimal 4 karakter!");
      return;
    }

    setLoading(true);

    try {
      // Ambil daftar user yang sudah terdaftar
      const existingUsers =
        JSON.parse(localStorage.getItem("registeredUsers")) || [];

      // Cek apakah username sudah ada
      const userExists = existingUsers.find(
        (user) => user.username === username,
      );
      if (userExists) {
        alert("Username sudah digunakan! Silakan pilih username lain.");
        setLoading(false);
        return;
      }

      // Tambahkan user baru
      const newUser = {
        username,
        password,
        role: "pelanggan",
        createdAt: new Date().toISOString(),
      };

      existingUsers.push(newUser);
      localStorage.setItem("registeredUsers", JSON.stringify(existingUsers));

      alert("Registrasi berhasil! Silakan login.");
      navigate("/login");
    } catch (error) {
      alert("Registrasi gagal, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        {/* HEADER */}
        <div className="register-header">
          <h1>☕ Coffee App</h1>
          <p>Daftar Akun Baru</p>
        </div>

        {/* FORM REGISTER */}
        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              required
            />
          </div>

          <div className="form-group">
            <label>Konfirmasi Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password"
              required
            />
          </div>

          <button type="submit" disabled={loading} className="register-button">
            {loading ? "Loading..." : "Daftar"}
          </button>
        </form>

        {/* FOOTER */}
        <div className="register-footer">
          <p>
            Sudah punya akun?{" "}
            <Link to="/login" style={{ color: "#007bff" }}>
              Login di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
