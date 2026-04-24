import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { jwtDecode } from "jwt-decode";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();
  const [coffeeList, setCoffeeList] = useState([]);
  const [user, setUser] = useState(null);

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

  useEffect(() => {
    fetchCoffee();
    const token = localStorage.getItem("token");
    if (token) {
      if (isTokenValid(token)) {
        setUser(jwtDecode(token));
      } else {
        console.log("Invalid token on landing page, clearing stored auth.");
        localStorage.removeItem("token");
        localStorage.removeItem("auth");
        localStorage.removeItem("user");
      }
    }
  }, []);

  const fetchCoffee = async () => {
    try {
      const response = await axiosInstance.get(import.meta.env.VITE_API_URL);
      setCoffeeList(response.data || response);
    } catch (error) {
      console.log("Error loading coffee list:", error);
    }
  };

  const handleLogin = () => {
    navigate("/login");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className="landing-wrapper">
      <header className="landing-header">
        <div className="brand">
          <div className="brand-icon">☕</div>
          <div>
            <h1>Coffee App</h1>
            <p>Secangkir kopi berkualitas untuk semua suasana.</p>
          </div>
        </div>

        <div className="header-actions">
          {user ? (
            <>
              <span className="user-name">
                Halo, {user?.username || "Barista"}
              </span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button className="btn-login" onClick={handleLogin}>
              Masuk / Daftar
            </button>
          )}
        </div>
      </header>

      <section className="hero">
        <div className="hero-text">
          <h2>Temukan Sensasi Kopi Es</h2>
          <p>
            Jelajahi berbagai pilihan kopi iced terbaik, penuh citarasa dan
            aroma sedap yang membuat harimu lebih hangat.
          </p>
          <div className="hero-buttons">
            <button onClick={handleLogin} className="btn-primary">
              Mulai Belanja
            </button>
            <button
              onClick={() => window.scrollTo({ top: 740, behavior: "smooth" })}
              className="btn-secondary"
            >
              Lihat Menu Kopi
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img src="../../src/assets/Cappuccino.jpeg" alt="Coffee aesthetic" />
        </div>
      </section>

      <section className="feature-cards">
        <div className="feature-card">
          <h3>Ragam Kopi Premium</h3>
          <p>
            Setiap sajian dibuat dari biji kopi terbaik dan diproses dengan
            teknik modern.
          </p>
        </div>
        <div className="feature-card">
          <h3>Resep Spesial</h3>
          <p>
            Minuman dingin dengan kombinasi rasa unik, cocok untuk teman kerja
            atau santai sore.
          </p>
        </div>
        <div className="feature-card">
          <h3>Order Mudah</h3>
          <p>
            Login sekali dan nikmati pengalaman belanja kopi yang cepat dan
            nyaman.
          </p>
        </div>
      </section>

      <section className="coffee-list-section" id="coffee-menu">
        <div className="section-title">
          <div>
            <span>Best Seller</span>
            <h2>Kopi Es Favorit</h2>
          </div>
          <button className="btn-primary" onClick={handleLogin}>
            Pesan Sekarang
          </button>
        </div>

        <div className="coffee-grid">
          {coffeeList.slice(0, 8).map((coffee) => (
            <article className="coffee-card" key={coffee.id}>
              <div className="coffee-card-image">
                <img src={coffee.image} alt={coffee.title} />
              </div>
              <div className="coffee-card-body">
                <span className="coffee-tag">Iced Coffee</span>
                <h3>{coffee.title}</h3>
                <p>{coffee.description}</p>
                <div className="coffee-meta">
                  <span>{coffee.ingredients?.slice(0, 3).join(", ")}</span>
                  <button onClick={handleLogin} className="btn-small">
                    Login untuk Order
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="landing-footer">
        <div>
          <h3>Coffee App</h3>
          <p>
            Secangkir kopi berkualitas untuk setiap suasana. Nikmati rasa premium kapan
            saja.
          </p>
        </div>
        <span>© 2026 Coffee App</span>
      </footer>
    </div>
  );
};

export default LandingPage;
