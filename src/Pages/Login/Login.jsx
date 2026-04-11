import axios from "axios";
import {jwtDecode }from "jwt-decode";
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) return;

    setLoading(true);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/login`,
        {
          username,
          password,
        }
      );

      const token = response.data?.token;

      if (!token) {
        alert("Login gagal: token tidak ditemukan");
        return;
      }

      localStorage.setItem("token", token);

      const decoded = jwtDecode(token);

      // redirect berdasarkan role
      if (decoded?.role === "pelanggan") {
        navigate("/");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);

      // tampilkan error ke user
      alert(
        error?.response?.data?.message ||
          "Login gagal, periksa username/password"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return;

      const decoded = jwtDecode(token);

      if (decoded?.role === "pelanggan") {
        navigate("/");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      console.log("Token error:", error);
      localStorage.removeItem("token"); // hapus token rusak
    }
  }, []);

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <NavLink to="/">
            <div className="login-logo-icon"></div>
          </NavLink>
          <h2>PeTIK Niaga</h2>
          <p>Login</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="login-field">
          <label>Username</label>
          <input
            type="text"
            placeholder="Masukkan username"
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            required
            autoFocus
          />
        </div>

        <div className="login-field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Masukkan password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        <button type="submit" className="btn-login" disabled={loading}>
          {loading ? "Loading..." : "Masuk"}
        </button>
      </form>
    </div>
  );
};

export default Login;