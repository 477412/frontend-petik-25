import React, { useEffect, useState } from "react";
import { NavLink, useOutletContext } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";

const Pelanggan = () => {
  const [pelanggan, setPelanggan] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getPelanggan();
  }, []);

  const getPelanggan = async () => {
    try {
      const result = await axiosInstance.get('/pelanggan');
      console.log(result.data.data);
      setPelanggan(result.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = pelanggan.filter((item) => 
    item.nama?.toLowerCase().includes(search.toLowerCase())
  );

  const ITEMS_PER_PAGE = 5;
  const totalPage = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDelete = async (uuid) => {
    if (window.confirm("Yakin hapus pelanggan?")) {
      try {
        await axiosInstance.delete(`/pelanggan/${uuid}`);
        getPelanggan();
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Pelanggan</h3>
        <NavLink to="/dashboard/pelanggan/add">Tambah Pelanggan</NavLink>
      </div>
      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Telepon</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr key={item.uuid || index}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{item.nama || 'N/A'}</td>
                <td>{item.email || 'N/A'}</td>
                <td>{item.telepon || 'N/A'}</td>
                <td>
                  <NavLink to={`/dashboard/pelanggan/edit/${item.uuid}`}>Edit</NavLink>
                  <button onClick={() => handleDelete(item.uuid)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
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

export default Pelanggan;

