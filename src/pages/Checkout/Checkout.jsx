import { jwtDecode } from "jwt-decode";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();
  const { uuid } = useParams();
  const token = localStorage.getItem("token");
  const userToken = token ? jwtDecode(token) : null;

  const [step, setStep] = useState(1);
  const [qty, setQty] = useState(1);
  const [coffee, setCoffee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [midtransToken, setMidtransToken] = useState(null);

  useEffect(() => {
    getCoffee();
  }, [uuid]);

  const getCoffee = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get(`/${uuid}`);
      let data = response.data;

      if (!data || Array.isArray(data)) {
        const responseAll = await axiosInstance.get("/");
        data = responseAll.data.find((item) => String(item.id) === String(uuid));
      }

      setCoffee(data || null);
    } catch (error) {
      console.error("Error loading coffee item:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCustomerName = () => {
    if (userToken?.username) return userToken.username;
    if (userToken?.name) return userToken.name;
    return localStorage.getItem("user") || "Pelanggan";
  };

  const totalHarga = coffee ? qty * 20000 : 0;

  const handleLanjutPembayaran = (e) => {
    e.preventDefault();
    if (!coffee) {
      alert("Kopi belum dimuat. Tunggu sebentar dan coba lagi.");
      return;
    }
    setStep(2);
  };

  const handleBayar = async () => {
    if (!coffee) {
      alert("Produk belum tersedia.");
      return;
    }

    const customerName = getCustomerName();
    const newOrder = {
      id: `ORD-${Date.now()}`,
      coffeeId: coffee.id,
      title: coffee.title,
      qty,
      price: 20000,
      total: totalHarga,
      customer: customerName,
      username: customerName,
      status: "Pending",
      date: new Date().toLocaleDateString("id-ID"),
      createdAt: new Date().toISOString(),
      notes: "",
    };

    const savedOrders = JSON.parse(localStorage.getItem("coffeeOrders") || "[]");
    savedOrders.push(newOrder);
    localStorage.setItem("coffeeOrders", JSON.stringify(savedOrders));

    // Simulasi pembayaran Midtrans
    alert("Pembayaran berhasil! Silakan lanjutkan ke halaman selesai.");
    navigate(`/checkout/selesai?order_id=${newOrder.id}`);
  };

  if (loading) {
    return <div>Memuat data kopi...</div>;
  }

  if (!coffee) {
    return (
      <div>
        <h3>Kopi tidak ditemukan</h3>
        <p>Silakan kembali ke dashboard dan pilih kopi lainnya.</p>
        <button onClick={() => navigate("/")}>Kembali</button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h3>Checkout Kopi</h3>
      <div className="checkout-card">
        <img src={coffee.image} alt={coffee.title} className="checkout-image" />
        <div className="checkout-details">
          <h2>{coffee.title}</h2>
          <p>{coffee.description}</p>
          <p>
            <strong>Harga estimasi:</strong> Rp 20.000 / cup
          </p>
          <p>
            <strong>Pelanggan:</strong> {getCustomerName()}
          </p>
        </div>
      </div>

      {step === 1 ? (
        <form onSubmit={handleLanjutPembayaran} className="checkout-form">
          <label>
            Jumlah pesanan:
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            />
          </label>
          <button type="submit">Lanjut ke Konfirmasi</button>
        </form>
      ) : (
        <div className="checkout-summary">
          <h4>Ringkasan Pesanan</h4>
          <p>{coffee.title}</p>
          <p>Jumlah: {qty}</p>
          <p>Harga per cup: Rp 20.000</p>
          <p>
            <strong>Total: Rp {totalHarga.toLocaleString("id-ID")}</strong>
          </p>
          <div className="checkout-actions">
            <button onClick={() => setStep(1)}>Kembali</button>
            <button onClick={handleBayar}>Bayar dengan Midtrans</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
