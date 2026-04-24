import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./CheckoutSelesai.css";

const CheckoutSelesai = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [order, setOrder] = useState(null);

  const orderId = params.get("order_id") || "";

  useEffect(() => {
    if (!orderId) return;
    const savedOrders = JSON.parse(
      localStorage.getItem("coffeeOrders") || "[]",
    );
    const foundOrder = savedOrders.find((item) => item.id === orderId);
    setOrder(foundOrder || null);
  }, [orderId]);

  if (!order) {
    return (
      <div>
        <h2>Pesanan tidak ditemukan</h2>
        <p>Silakan kembali ke dashboard untuk memesan ulang.</p>
        <button onClick={() => navigate("/dashboard")}>
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-success">
      <h2>Terima kasih! Pesanan Anda berhasil disimpan.</h2>
      <p>No. Pesanan: {order.id}</p>
      <div className="order-summary">
        <p>
          <strong>Produk:</strong> {order.title}
        </p>
        <p>
          <strong>Jumlah:</strong> {order.qty}
        </p>
        <p>
          <strong>Total:</strong> Rp {order.total.toLocaleString("id-ID")}
        </p>
        <p>
          <strong>Pelanggan:</strong> {order.customer}
        </p>
        <p>
          <strong>Status:</strong> {order.status}
        </p>
      </div>
      <div className="checkout-buttons">
        <button onClick={() => navigate("/dashboard")}>
          Kembali ke Dashboard
        </button>
        <button onClick={() => navigate("/dashboard/pesanan")}>
          Lihat Pesanan
        </button>
      </div>
    </div>
  );
};

export default CheckoutSelesai;
