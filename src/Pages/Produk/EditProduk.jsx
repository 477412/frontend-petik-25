import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance.jsx';

const EditProduk = () => {
  const navigate = useNavigate();
  const { uuid } = useParams(); 

  // State form 
  const [namaProduk, setNamaProduk] = useState('');
  const [stok, setStok] = useState(0);
  const [harga, setHarga] = useState(0);
  const [kategori, setKategori] = useState('');
  const [gambar, setGambar] = useState(null);
  const [kategoriList, setKategoriList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  // Fetch data produk & kategori saat load
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch produk by uuid
        const produkRes = await axiosInstance.get(`/produk/${uuid}`);
        const produkData = produkRes.data.data;
        setNamaProduk(produkData.nama_barang);
        setStok(produkData.stok);
        setHarga(produkData.harga);
        setKategori(produkData.kategori?.uuid || '');
        setPreview(produkData.url_gambar || null);

        // Fetch list kategori (sama seperti Add)
        const kategoriRes = await axiosInstance.get('/kategori');
        setKategoriList(Array.isArray(kategoriRes.data.data) ? kategoriRes.data.data : []);
      } catch (error) {
        console.error('Error fetch data:', error);
        alert('Gagal load data produk');
        navigate('/dashboard/produk');
      }
    };
    fetchData();
  }, [uuid, navigate]);

  // Handle update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('nama_barang', namaProduk);
      formData.append('stok', stok);
      formData.append('harga', harga);
      formData.append('kategori_uuid', kategori);
      if (gambar) formData.append('gambar', gambar);

      await axiosInstance.put(`/produk/${uuid}`, formData);
      alert('Produk berhasil diupdate!');
      navigate('/dashboard/produk');
    } catch (error) {
      console.error('Update error:', error);
      alert('Gagal update: ' + (error.response?.data?.message || 'Coba lagi'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-produk-container">
      <div className="users-header">
        <h3>Edit Produk</h3>
        <button onClick={() => navigate('/dashboard/produk')} className="back-btn">Kembali</button>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-grip">
          <label>Nama Produk</label>
          <input
            type="text"
            value={namaProduk}
            onChange={(e) => setNamaProduk(e.target.value)}
            required
          />
        </div>
        <div className="form-grip">
          <label>Stok</label>
          <input
            type="number"
            value={stok}
            onChange={(e) => setStok(Number(e.target.value))}
            required
          />
        </div>
        <div className="form-grip">
          <label>Harga</label>
          <input
            type="number"
            value={harga}
            onChange={(e) => setHarga(Number(e.target.value))}
            required
          />
        </div>
        <div className="form-grip">
          <label>Kategori</label>
          <select value={kategori} onChange={(e) => setKategori(e.target.value)} required>
            <option value="">-- Pilih Kategori --</option>
            {kategoriList.map((kat) => (
              <option key={kat.uuid} value={kat.uuid}>{kat.nama}</option>
            ))}
          </select>
        </div>
        <div className="form-grip">
          <label>Gambar (opsional, ganti jika perlu)</label>
          {preview && <img src={preview} alt="Preview" width="100" />}
          <input type="file" onChange={(e) => setGambar(e.target.files[0])} accept="image/*" />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Menyimpan...' : 'Update Produk'}
        </button>
      </form>
    </div>
  );
};

export default EditProduk;

