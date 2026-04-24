import React, { useEffect, useState } from "react";
import { NavLink, useOutletContext } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./Produk.css";

const Produk = () => {
  const [produk, setProduk] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search = "" } = useOutletContext() || {};

  const token = localStorage.getItem("token");
  const userToken = token ? jwtDecode(token) : null;
  const isAdmin = userToken?.role === "admin";

  // Dummy Categories
  const dummyCategories = [
    { id: "1", nama: "Kopi Susu" },
    { id: "2", nama: "Kopi Hitam" },
    { id: "3", nama: "Non-Kopi" },
    { id: "4", nama: "Camilan" },
  ];

  useEffect(() => {
    getProduct();
    setCategories(dummyCategories);
  }, []);

  const getProduct = () => {
    // Ambil data dari LocalStorage
    const storedProduk = JSON.parse(localStorage.getItem("produkList")) || [];
    setProduk(storedProduk);
  };

  const categoryName = (jenis_produk_id) => {
    const category = categories.find(
      (c) => c.id === jenis_produk_id || c.id === String(jenis_produk_id),
    );
    return category ? category.nama : "-";
  };

  const filteredData = produk.filter((item) => {
    return item.nama_barang?.toLowerCase().includes(search.toLowerCase());
  });

  const ITEMS_PER_PAGE = 5;
  const totalPage = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;

  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleDelete = (uuid) => {
    const msg = window.confirm("Yakin ingin menghapus produk ini?");
    if (!msg) return;

    // Hapus dari state dan LocalStorage
    const updatedProduk = produk.filter((p) => p.uuid !== uuid);
    localStorage.setItem("produkList", JSON.stringify(updatedProduk));
    setProduk(updatedProduk);
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Produk (Data Lokal)</h3>
        {isAdmin && <NavLink to="/dashboard/produk/add">Tambah Produk</NavLink>}
      </div>
      <div className="table-wrapper">
        <table className="produk-table" border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Min Stok</th>
              <th>Harga</th>
              <th>Kategori</th>
              <th>Gambar</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((item, index) => (
                <tr key={index}>
                  <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                  <td>{item.nama_barang}</td>
                  <td>{item.min_stok}</td>
                  <td>Rp {Number(item.harga).toLocaleString("id-ID")}</td>
                  <td>{categoryName(item.jenis_produk_id)}</td>
                  <td>
                    {item.url ? (
                      <img
                        src={item.url}
                        alt="gambar"
                        width={80}
                        style={{ objectFit: "cover", borderRadius: "5px" }}
                      />
                    ) : (
                      "Tidak ada"
                    )}
                  </td>
                  <td>
                    {isAdmin && (
                      <>
                        <NavLink
                          to={`/dashboard/produk/edit/${item.uuid}`}
                          className="btn-edit"
                          style={{ marginRight: "10px" }}
                        >
                          Edit
                        </NavLink>
                        <button
                          onClick={() => handleDelete(item.uuid)}
                          className="btn-delete"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  Belum ada produk. Silakan tambah data baru.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPage > 1 && (
        <div className="pagination">
          <button
            className="btn-page"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            &laquo; Prev
          </button>
          {Array.from({ length: totalPage }).map((_, i) => (
            <button
              className={currentPage === i + 1 ? "active-page" : ""}
              disabled={currentPage === i + 1}
              key={i}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            className="btn-page"
            disabled={currentPage === totalPage}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            &raquo; Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Produk;
