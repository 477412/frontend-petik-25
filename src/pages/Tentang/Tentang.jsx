import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Tentang.css";

const Tentang = () => {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <nav className="public-nav">
        <div className="brand" onClick={() => navigate("/")}>
          <div className="brand-icon">☕</div>
          <h2 className="brand-text">Coffee App</h2>
        </div>
        <div className="nav-links">
          <Link to="/">Beranda</Link>
          <Link to="/tentang" className="active">Tentang</Link>
          <Link to="/kontak">Kontak</Link>
          <Link to="/login" className="login-btn">Masuk</Link>
        </div>
      </nav>

      <div className="tentang-container">
        <div className="tentang-hero">
          <h1>Cerita di Balik Secangkir Kopi Kami</h1>
          <p>Berawal dari kecintaan terhadap aroma kopi di pagi hari, kami menghadirkan cita rasa premium langsung ke genggaman Anda.</p>
        </div>

        <div className="tentang-content">
          <div className="tentang-image">
            <img src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800" alt="Coffee beans" />
          </div>
          <div className="tentang-text">
            <h2>Visi Kami</h2>
            <p>
              Kami percaya bahwa kopi bukan sekadar minuman, melainkan teman yang mengawali hari, penghangat obrolan, dan penyemangat saat lelah. 
              Misi kami adalah menyajikan kopi terbaik dengan biji pilihan yang disangrai dengan penuh cinta.
            </p>
            <h3>Kenapa Memilih Coffee App?</h3>
            <ul>
              <li>🌱 Biji kopi pilihan dari petani lokal.</li>
              <li>☕ Diramu oleh barista berpengalaman.</li>
              <li>🛵 Pengiriman cepat dan aman.</li>
              <li>💖 Dibuat dengan passion dan dedikasi.</li>
            </ul>
          </div>
        </div>
      </div>

      <footer className="public-footer">
        <div>
          <h3>Coffee App</h3>
          <p>Secangkir kopi berkualitas untuk setiap suasana. Nikmati rasa premium kapan saja.</p>
        </div>
        <span>© {new Date().getFullYear()} Coffee App. All rights reserved.</span>
      </footer>
    </div>
  );
};

export default Tentang;
