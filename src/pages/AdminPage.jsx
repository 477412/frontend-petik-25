import { useEffect, useState } from "react";
import "./AdminPage.css";

const AdminPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("orders"));
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error parsing orders:", error);
      setOrders([]);
    }
  }, []);

  const handleUpdateStatus = (id, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === id ? { ...order, status: newStatus } : order,
    );

    // update state
    setOrders(updatedOrders);

    // update localStorage
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  };

  return (
    <div className="admin-page">
      <h1>Admin Orders</h1>

      {orders.length === 0 ? (
        <p>Tidak ada order</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <img
              src={order.image}
              alt={order.title}
              className="order-image"
            />
            <h2>{order.title}</h2>
            <p>User: {order.userEmail}</p>
            <p>Status: {order.status}</p>
            <div className="order-actions">
              <button
                onClick={() => handleUpdateStatus(order.id, "approved")}
                className="approve-button"
              >
                Approve
              </button>

              <button
                onClick={() => handleUpdateStatus(order.id, "rejected")}
                className="reject-button"
              >
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminPage;
