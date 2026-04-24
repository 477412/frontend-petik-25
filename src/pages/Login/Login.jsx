import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const isTokenValid = (token) => {
    if (!token) return false;
    try {
      const decoded = jwtDecode(token);
      return Boolean(
        decoded && (decoded.username || decoded.name || decoded.email),
      );
    } catch (error) {
      return false;
    }
  };

  // ===== REDIRECT JIKA SUDAH LOGIN =====
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      if (isTokenValid(token)) {
        navigate("/dashboard");
      } else {
        localStorage.removeItem("token");
        localStorage.removeItem("auth");
        localStorage.removeItem("user");
      }
    }
  }, [navigate]);

  const saveAuth = (tokenValue, userData) => {
    const authData = {
      token: tokenValue,
      user: userData,
    };
    localStorage.setItem("token", tokenValue);
    localStorage.setItem("auth", JSON.stringify(authData));
    localStorage.setItem("user", userData.username || userData.name || "User");
  };

  // ===== HANDLE MANUAL LOGIN =====
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Username dan password harus diisi!");
      return;
    }

    setLoading(true);

    try {
      // 1. Mengecek apakah ini akun admin default
      let isValidUser = false;
      let userRole = "pelanggan";
      if (username === "admin" && password === "admin123") {
        isValidUser = true;
        userRole = "admin";
      } else {
        // 2. Mengecek apakah pengguna ini ada di daftar yang sudah Register
        const existingUsers =
          JSON.parse(localStorage.getItem("registeredUsers")) || [];
        const foundUser = existingUsers.find(
          (user) => user.username === username && user.password === password,
        );

        if (foundUser) {
          isValidUser = true;
          userRole = foundUser.role || "pelanggan";
        }
      }

      // 3. Jika salah, beri peringatan dan batalkan proses login
      if (!isValidUser) {
        alert("Username atau password salah! Coba lagi ya.");
        setLoading(false);
        return;
      }

      // Jika benar, kita buat token palsu untuk simulasi login berhasil
      const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
      const payload = btoa(
        JSON.stringify({
          username: username,
          role: userRole,
          iat: Math.floor(Date.now() / 1000),
        }),
      );
      const signature = btoa("coffee-secret-key");

      const dummyToken = `${header}.${payload}.${signature}`;
      saveAuth(dummyToken, { username, role: userRole });

      alert(`Selamat datang, ${username}!`);
      navigate("/dashboard");
    } catch (error) {
      alert("Login gagal, coba lagi");
    } finally {
      setLoading(false);
    }
  };

  // ===== HANDLE GOOGLE LOGIN =====
  const handleGoogleLoginSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);

      const userData = {
        name: decoded.name || "Google User",
        email: decoded.email || "",
        role: "admin",
      };
      saveAuth(credentialResponse.credential, userData);

      alert(`Selamat datang, ${decoded.name || "Google User"}!`);
      navigate("/dashboard");
    } catch (error) {
      alert("Google login gagal!");
    }
  };

  const handleGoogleLoginError = () => {
    alert("Google login gagal!");
  };

  return (
    <div className="login-container">
      <div className="login-box">
        {/* HEADER */}
        <div className="login-header">
          <h1>☕ Coffee App</h1>
          <p>Masuk ke Dashboard Kopi</p>
        </div>

        {/* FORM LOGIN */}
        <form onSubmit={handleSubmit} className="login-form">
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

          <button type="submit" disabled={loading} className="login-button">
            {loading ? "Loading..." : "Masuk"}
          </button>
        </form>

        {/* DIVIDER */}
        <div className="divider">
          <span>atau</span>
        </div>

        {/* GOOGLE LOGIN */}
        <div className="google-login">
          <GoogleLogin
            onSuccess={handleGoogleLoginSuccess}
            onError={handleGoogleLoginError}
            text="signin_with"
          />
        </div>

        {/* FOOTER */}
        <div className="login-footer">
          <p>Username demo: admin | Password demo: admin123</p>
          <p style={{ marginTop: "15px" }}>
            Belum punya akun?{" "}
            <Link to="/register" style={{ color: "#007bff" }}>
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
