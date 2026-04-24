import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Tentang/Tentang.css"; // Kita meminjam style dari Tentang.css

const Kontak = () => {
  const navigate = useNavigate();
  const [pesan, setPesan] = useState("");

  const handleKirim = (e) => {
    e.preventDefault();
    alert("Terima kasih! Pesanmu telah terkirim.");
    setPesan("");
  };

  return (
    <div className="page-wrapper">
      <nav className="public-nav">
        <div className="brand" onClick={() => navigate("/")}>
          <div className="brand-icon">☕</div>
          <h2 className="brand-text">Coffee App</h2>
        </div>
        <div className="nav-links">
          <Link to="/">Beranda</Link>
          <Link to="/tentang">Tentang</Link>
          <Link to="/kontak" className="active">Kontak</Link>
          <Link to="/login" className="login-btn">Masuk</Link>
        </div>
      </nav>

      <div className="kontak-container">
        <div className="tentang-hero">
          <h1>Hubungi Kami</h1>
          <p>Punya pertanyaan, saran, atau sekadar ingin menyapa? Jangan ragu untuk menghubungi tim Coffee App.</p>
        </div>

        <div className="tentang-content" style={{ alignItems: 'flex-start' }}>
          <div className="tentang-text" style={{ flex: 1 }}>
            <h2>Informasi Kontak</h2>
            <p>Kami selalu siap menyeduh kopi terbaik dan menjawab pertanyaan Anda.</p>
            
            <ul style={{ marginTop: '20px' }}>
              <li>📍 <strong>Alamat:</strong> Jl. Kopi Nikmat No. 123, Jakarta</li>
              <li>📞 <strong>Telepon:</strong> +62 812 3456 7890</li>
              <li>✉️ <strong>Email:</strong> halo@coffeeapp.com</li>
              <li>⏰ <strong>Jam Buka:</strong> Senin - Minggu, 08:00 - 22:00</li>
            </ul>
          </div>
          
          <div style={{ flex: 1, backgroundColor: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#6f4e37' }}>Kirim Pesan</h3>
            <form onSubmit={handleKirim} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Nama Anda</label>
                <input type="text" required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Email</label>
                <input type="email" required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Pesan</label>
                <textarea 
                  required 
                  rows="4" 
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}
                ></textarea>
              </div>
              <button type="submit" style={{ backgroundColor: '#6f4e37', color: 'white', padding: '12px', border: 'none', borderRadius: '5px', fontWeight: 'bold', cursor: 'pointer' }}>
                Kirim Sekarang
              </button>
            </form>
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

export default Kontak;
