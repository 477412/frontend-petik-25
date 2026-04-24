import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./Pesanan.css";

const Pesanan = () => {
  const [pesanan, setPesanan] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const token = localStorage.getItem("token");
  const userToken = token ? jwtDecode(token) : null;
  const currentUser = userToken?.username || localStorage.getItem("user") || "User";
  const isAdmin = userToken?.role === "admin";

  useEffect(() => {
    getPesanan();
  }, []);

  const getPesanan = () => {
    const allOrders = JSON.parse(localStorage.getItem("coffeeOrders") || "[]");
    const pendingOrders = allOrders.filter((order) => order.status === "Pending");
    
    if (!isAdmin) {
      const userOrders = pendingOrders.filter((order) => order.username === currentUser);
      setPesanan(userOrders);
    } else {
      setPesanan(pendingOrders);
    }
  };

  const filteredData = pesanan.filter((item) =>
    item.title?.toLowerCase().includes(search.toLowerCase()) ||
    item.customer?.toLowerCase().includes(search.toLowerCase())
  );

  const ITEMS_PER_PAGE = 5;
  const totalPage = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleUpdateStatus = (orderId, newStatus) => {
    const allOrders = JSON.parse(localStorage.getItem("coffeeOrders") || "[]");
    const orderIndex = allOrders.findIndex((item) => item.id === orderId);
    if (orderIndex !== -1) {
      allOrders[orderIndex].status = newStatus;
      localStorage.setItem("coffeeOrders", JSON.stringify(allOrders));
      getPesanan();
    }
  };

  const handleDelete = (orderId) => {
    if (window.confirm("Yakin hapus pesanan?")) {
      const allOrders = JSON.parse(localStorage.getItem("coffeeOrders") || "[]");
      const filtered = allOrders.filter((item) => item.id !== orderId);
      localStorage.setItem("coffeeOrders", JSON.stringify(filtered));
      getPesanan();
    }
  };

  const handleAddNote = (orderId) => {
    const note = prompt("Tambahkan catatan untuk pesanan ini:");
    if (note !== null) {
      const allOrders = JSON.parse(localStorage.getItem("coffeeOrders") || "[]");
      const orderIndex = allOrders.findIndex((item) => item.id === orderId);
      if (orderIndex !== -1) {
        allOrders[orderIndex].notes = note;
        localStorage.setItem("coffeeOrders", JSON.stringify(allOrders));
        getPesanan();
      }
    }
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>{isAdmin ? "Pesanan Baru" : "Pesanan Saya"}</h3>
      </div>
      <div className="table-wrapper">
        <table className="produk-table" border={1}>
          <thead>
            <tr>
              <th>No</th>
              {isAdmin && <th>Customer</th>}
              <th>Produk</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Tanggal</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 7 : 6}>
                  {isAdmin ? "Tidak ada pesanan baru" : "Tidak ada pesanan Anda"}
                </td>
              </tr>
            ) : (
              paginatedData.map((item, index) => (
                <tr key={item.id}>
                  <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                  {isAdmin && <td>{item.customer}</td>}
                  <td>{item.title}</td>
                  <td>{item.qty}</td>
                  <td>Rp {item.total.toLocaleString("id-ID")}</td>
                  <td>{item.date}</td>
                  <td>
                    {isAdmin ? (
                      <div className="action-buttons">
                        <button
                          onClick={() => handleUpdateStatus(item.id, "Completed")}
                          className="btn-approve"
                          style={{ marginRight: "5px" }}
                        >
                          Setujui
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(item.id, "Rejected")}
                          className="btn-reject"
                          style={{ marginRight: "5px" }}
                        >
                          Tolak
                        </button>
                        <button
                          onClick={() => handleAddNote(item.id)}
                          className="btn-blue"
                        >
                          Catatan
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="btn-delete"
                      >
                        Batalkan
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {totalPage > 1 && (
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)}>
            Prev
          </button>
          {Array.from({ length: totalPage }, (_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active-page" : ""}
              onClick={() => setCurrentPage(i + 1)}
              disabled={currentPage === i + 1}
            >
              {i + 1}
            </button>
          ))}
          <button disabled={currentPage === totalPage} onClick={() => setCurrentPage((p) => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Pesanan;
