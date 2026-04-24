import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Produk.css";

const AddProduk = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nama_barang: "",
    min_stok: "",
    harga: "",
    jenis_produk_id: "1",
    url: "",
  });
  const [loading, setLoading] = useState(false);

  const categories = [
    { id: "1", nama: "Kopi Susu" },
    { id: "2", nama: "Kopi Hitam" },
    { id: "3", nama: "Non-Kopi" },
    { id: "4", nama: "Camilan" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nama_barang || !formData.harga) {
      alert("Nama produk dan harga wajib diisi!");
      return;
    }

    setLoading(true);

    try {
      const existingProduk = JSON.parse(localStorage.getItem("produkList")) || [];
      
      const newProduk = {
        uuid: crypto.randomUUID(),
        nama_barang: formData.nama_barang,
        min_stok: Number(formData.min_stok) || 0,
        harga: Number(formData.harga),
        jenis_produk_id: formData.jenis_produk_id,
        url: formData.url || "",
        createdAt: new Date().toISOString(),
      };

      existingProduk.push(newProduk);
      localStorage.setItem("produkList", JSON.stringify(existingProduk));

      alert("Produk berhasil ditambahkan!");
      navigate("/dashboard/produk");
    } catch (error) {
      alert("Gagal menambahkan produk. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-produk-container">
      <div className="add-produk-header">
        <h3>Tambah Produk Baru</h3>
        <button 
          className="btn-back" 
          onClick={() => navigate("/dashboard/produk")}
        >
          &larr; Kembali
        </button>
      </div>

      <form onSubmit={handleSubmit} className="add-produk-form">
        <div className="form-group">
          <label>Nama Produk *</label>
          <input
            type="text"
            name="nama_barang"
            value={formData.nama_barang}
            onChange={handleChange}
            placeholder="Masukkan nama produk"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Harga *</label>
            <input
              type="number"
              name="harga"
              value={formData.harga}
              onChange={handleChange}
              placeholder="Masukkan harga"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Min Stok</label>
            <input
              type="number"
              name="min_stok"
              value={formData.min_stok}
              onChange={handleChange}
              placeholder="Minimal stok"
              min="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Kategori</label>
          <select
            name="jenis_produk_id"
            value={formData.jenis_produk_id}
            onChange={handleChange}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nama}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>URL Gambar</label>
          <input
            type="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/dashboard/produk")}
          >
            Batal
          </button>
          <button
            type="submit"
            className="btn-submit"
            disabled={loading}
          >
            {loading ? "Menyimpan..." : "Simpan Produk"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduk;

