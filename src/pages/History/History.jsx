import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./History.css";

const History = () => {
  const [history, setHistory] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const token = localStorage.getItem("token");
  const userToken = token ? jwtDecode(token) : null;
  const currentUser = userToken?.username || localStorage.getItem("user") || "User";
  const isAdmin = userToken?.role === "admin";

  useEffect(() => {
    getHistory();
  }, []);

  const getHistory = () => {
    const allOrders = JSON.parse(localStorage.getItem("coffeeOrders") || "[]");
    const completedOrders = allOrders.filter(
      (order) => order.status === "Completed" || order.status === "Rejected"
    );
    
    if (!isAdmin) {
      const userOrders = completedOrders.filter((order) => order.username === currentUser);
      setHistory(userOrders);
    } else {
      setHistory(completedOrders);
    }
  };

  const filteredData = history.filter((item) =>
    item.title?.toLowerCase().includes(search.toLowerCase()) ||
    item.customer?.toLowerCase().includes(search.toLowerCase())
  );

  const ITEMS_PER_PAGE = 5;
  const totalPage = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div>
      <div className="kategori-header">
        <h3>{isAdmin ? "Riwayat Pesanan Semua" : "Riwayat Pesanan Saya"}</h3>
      </div>
      <div className="table-wrapper">
        <table className="produk-table" border={1}>
          <thead>
            <tr>
              <th>No</th>
              {isAdmin && <th>Customer</th>}
              <th>Produk</th>
              <th>Total Harga</th>
              <th>Status</th>
              <th>Tanggal</th>
              {isAdmin && <th>Catatan</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 7 : 5}>Tidak ada riwayat</td>
              </tr>
            ) : (
              paginatedData.map((item, index) => (
                <tr key={item.id}>
                  <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                  {isAdmin && <td>{item.customer}</td>}
                  <td>{item.title}</td>
                  <td>Rp {item.total.toLocaleString("id-ID")}</td>
                  <td>
                    <span style={{
                      color: item.status === "Completed" ? "green" : "red",
                      fontWeight: "bold"
                    }}>
                      {item.status}
                    </span>
                  </td>
                  <td>{item.date}</td>
                  {isAdmin && <td>{item.notes || "-"}</td>}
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

export default History;
