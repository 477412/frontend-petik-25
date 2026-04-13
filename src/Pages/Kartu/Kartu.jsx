import React, { useEffect, useState } from "react";
import { NavLink, useOutletContext } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";

const Kartu = () => {
  const [kartu, setKartu] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const { search } = useOutletContext();

  useEffect(() => {
    getKartu();
  }, []);

  const getKartu = async () => {
    try {
      const result = await axiosInstance.get('/kartu');
      console.log(result.data.data);
      setKartu(result.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredData = kartu.filter((item) => 
    item.nama?.toLowerCase().includes(search.toLowerCase())
  );

  const ITEMS_PER_PAGE = 5;
  const totalPage = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDelete = async (uuid) => {
    if (window.confirm("Yakin hapus kartu?")) {
      try {
        await axiosInstance.delete(`/kartu/${uuid}`);
        getKartu();
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <div>
      <div className="kategori-header">
        <h3>Daftar Kartu</h3>
        <NavLink to="/dashboard/kartu/add">Tambah Kartu</NavLink>
      </div>
      <div className="table-wrapper">
        <table border={1}>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Kartu</th>
              <th>Nomor Kartu</th>
              <th>Tipe</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr key={item.uuid || index}>
                <td>{(currentPage - 1) * ITEMS_PER_PAGE + index + 1}</td>
                <td>{item.nama || 'N/A'}</td>
                <td>{item.nomor || 'N/A'}</td>
                <td>{item.tipe || 'N/A'}</td>
                <td>
                  <NavLink to={`/dashboard/kartu/edit/${item.uuid}`}>Edit</NavLink>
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

export default Kartu;

