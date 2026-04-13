import { useState, useEffect } from "react";
import axiosInstance from "../../utils/axiosInstance";
import "./LandingPage.css";
import MyNavbar from "../../Components/MyNavbar/MyNavbar";

const LandingPage = () => {
  // State = tempat menyimpan data sementara di React
  const [categories, setCategories] = useState([]); // daftar kategori
  const [products, setProducts] = useState([]);     // daftar produk
  const [selectedCategory, setSelectedCategory] = useState(""); // kategori yang dipilih

  // Fungsi ambil data kategori dari API
  const getCategories = async () => {
    try {
      const res = await axiosInstance.get("/jenis-produk");
      setCategories(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Fungsi ambil data produk dari API
  const getProducts = async () => {
    try {
      const res = await axiosInstance.get("/produk");
      setProducts(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // useEffect = jalankan fungsi ini sekali saat halaman pertama kali dibuka
  useEffect(() => {
    getCategories();
    getProducts();
  }, []);

  // Filter produk berdasarkan kategori yang dipilih
  // Kalau tidak ada kategori dipilih, tampilkan semua produk
  const filteredProducts = selectedCategory
    ? products.filter(
        (p) => String(p.jenis_produk_id) === String(selectedCategory)
      )
    : products;

  // Cari nama kategori berdasarkan id
  const getCategoryName = (jenis_produk_id) => {
    const cat = categories.find((c) => c.id === jenis_produk_id);
    return cat ? cat.nama : "Produk";
  };

  return (
    <div className="landing-wrapper">
      {/* Navbar atas */}
      <MyNavbar search={""} setSearch={() => {}} />

      {/* Banner / Hero Section */}
      <div className="hero">
        <h1>Belanja Simpel, Hidup Lebih Praktis 🚀</h1>
        <p>Temukan berbagai produk pilihan dengan kualitas terbaik dan harga bersahabat.</p>
        <button>Lihat Produk</button>
      </div>

      {/* Tombol filter Kategori */}
      <div className="section-kategori">
        <h3>Kategori</h3>
        <div className="kategori-list">
          {/* Tombol "Semua" untuk menampilkan semua produk */}
          <button
            className={!selectedCategory ? "active" : ""}
            onClick={() => setSelectedCategory("")}
          >
            Semua
          </button>

          {/* Tombol tiap kategori dari API */}
          {categories.map((cat) => (
            <button
              key={cat.uuid}
              className={String(selectedCategory) === String(cat.id) ? "active" : ""}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.nama}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Produk - ditampilkan dalam bentuk card */}
      <div className="produk-grid">
        {/* Kalau produk kosong, tampilkan pesan */}
        {filteredProducts.length === 0 && (
          <p className="kosong">Produk tidak ditemukan</p>
        )}

        {/* Loop setiap produk, tampilkan sebagai card */}
        {filteredProducts.map((product) => (
          <div className="produk-card" key={product.id}>

            {/* Gambar produk */}
            <img
              src={product.url || product.gambar || "https://via.placeholder.com/300x200"}
              alt={product.nama_barang}
            />

            {/* Info produk */}
            <div className="produk-info">
              {/* Nama kategori (kecil, warna biru) */}
              <span className="badge-kategori">
                {getCategoryName(product.jenis_produk_id)}
              </span>

              {/* Nama produk */}
              <h4>{product.nama_barang}</h4>

              {/* Stok */}
              <p className="stok">Stok: {product.min_stok ?? "-"}</p>

              {/* Harga dengan format Rupiah */}
              <p className="harga">
                Rp {product.harga?.toLocaleString("id-ID")}
              </p>

              {/* Tombol aksi */}
              <div className="produk-actions">
                <button className="btn-keranjang">+ Keranjang</button>
                <button className="btn-beli">Beli</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="footer">
        <h4>Petik Niaga</h4>
        <p>Belanja mudah, harga terbaik, pengiriman cepat</p>
        <small>© 2026 Petik Niaga. All rights reserved.</small>
      </footer>
    </div>
  );
};

export default LandingPage;
