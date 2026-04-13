import React, { useEffect, useState } from "react";
import { NavLink, useOutletContext } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";

const Pesanan = () => {
  const [pesanan, setPesanan] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getPesanan();
  }, []);

  const getPesanan = async () => {
    try {
      const result = await axiosInstance.get('/pesanan');
      console.log('Pesanan data:', result.data.data);
      setPesanan(result.data.data || []);
    } catch (error) {
      console.log('Error pesanan:', error);
    }
  };

  const filteredData = pesanan.filter((item) => 
    item.customer?.toLowerCase().includes(search.toLowerCase()) || 
    item.status?.toLowerCase().includes(search.toLowerCase())
  );

  const ITEMS_PER_PAGE = 5;
  const totalPage = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDelete = async (uuid) => {
    if (window.confirm("Yakin hapus pesanan?")) {
      try {
        await axiosInstance.delete(`/pesanan/${uuid}`);
        getPesanan();
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Pesanan</h3>
        <NavLink to="/dashboard/pesanan/add">Tambah Pesanan</NavLink>
      </div>
      <div className="table-wrapper">
        <table className="produk-table" border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Customer</th>
              <th>Total Harga</th>
              <th>Status</th>
              <th>Tanggal</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6">Loading...</td></tr>
            ) : paginatedData.length === 0 ? (
              <tr><td colSpan="6">Tidak ada pesanan</td></tr>
            ) : (
              paginatedData.map((item, index) => (
                <tr key={item.uuid || index}>
                  <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                  <td>{item.customer || 'N/A'}</td>
                  <td>Rp {(item.total_harga || 0).toLocaleString('id-ID')}</td>
                  <td>{item.status || 'Pending'}</td>
                  <td>{item.created_at || 'N/A'}</td>
                  <td>
                    <NavLink to={`/dashboard/pesanan/edit/${item.uuid}`}>Edit</NavLink>
                    {' '}
                    <button onClick={() => handleDelete(item.uuid)} style={{background:'red', color:'white'}}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {totalPage > 1 && (
        <div className="pagination">
          <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>
            Prev
          </button>
          {Array.from({ length: totalPage }, (_, i) => (
            <button key={i} onClick={() => setCurrentPage(i + 1)} disabled={currentPage === i + 1}>
              {i + 1}
            </button>
          ))}
          <button disabled={currentPage === totalPage} onClick={() => setCurrentPage(p => p + 1)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Pesanan;

