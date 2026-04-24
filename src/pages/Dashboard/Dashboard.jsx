import "./Dashboard.css";
import { FaCoffee, FaList, FaStar, FaChartBar } from "react-icons/fa";
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";

const Dashboard = () => {
  const navigate = useNavigate();
  const [coffeeList, setCoffeeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const { search = "" } = useOutletContext() || {};

  useEffect(() => {
    fetchCoffeeData();
  }, []);

  const fetchCoffeeData = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(import.meta.env.VITE_API_URL);
      setCoffeeList(response.data || response);
      setLoading(false);
    } catch (error) {
      console.log("Error fetching coffee data:", error);
      setLoading(false);
    }
  };

  // ===== STATISTIK COFFEE =====
  const totalCoffeeTypes = coffeeList.length;
  const totalIngredients = coffeeList.reduce(
    (sum, coffee) => sum + (coffee.ingredients?.length || 0),
    0,
  );

  // ===== FILTER PENCARIAN =====
  const filteredCoffeeList = coffeeList.filter((coffee) =>
    coffee.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      {/* ===== HEADER SECTION ===== */}
      <div className="dashboard-header">
        <h1>☕ Coffee Dashboard</h1>
        <p>Kelola jenis-jenis kopi favorit Anda</p>
      </div>

      {/* ===== STATS CARDS ===== */}
      <div className="stats-grid">
        <div className="stat-card coffee-color">
          <div className="stat-icon">
            <FaCoffee size={30} />
          </div>
          <div className="stat-content">
            <h3>Jenis Kopi</h3>
            <p className="stat-value">{totalCoffeeTypes}</p>
          </div>
        </div>

        <div className="stat-card ingredient-color">
          <div className="stat-icon">
            <FaList size={30} />
          </div>
          <div className="stat-content">
            <h3>Total Bahan</h3>
            <p className="stat-value">{totalIngredients}</p>
          </div>
        </div>

        <div className="stat-card favorite-color">
          <div className="stat-icon">
            <FaStar size={30} />
          </div>
          <div className="stat-content">
            <h3>Top Coffee</h3>
            <p className="stat-value">Iced Coffee</p>
          </div>
        </div>

        <div className="stat-card chart-color">
          <div className="stat-icon">
            <FaChartBar size={30} />
          </div>
          <div className="stat-content">
            <h3>Rata-rata Bahan</h3>
            <p className="stat-value">
              {(totalIngredients / totalCoffeeTypes).toFixed(1)}
            </p>
          </div>
        </div>
      </div>

      {/* ===== COFFEE LIST SECTION ===== */}
      <div className="coffee-list-section">
        <h2>📋 Daftar Kopi Kami</h2>

        {loading ? (
          <div className="loading">Loading coffee data...</div>
        ) : filteredCoffeeList.length === 0 ? (
          <div className="empty-search">Tidak ada kopi yang cocok dengan pencarian "{search}".</div>
        ) : (
          <div className="coffee-grid">
            {filteredCoffeeList.map((coffee) => (
              <div key={coffee.id} className="coffee-card">
                <div className="coffee-image-wrapper">
                  <img
                    src={coffee.image}
                    alt={coffee.title}
                    className="coffee-image"
                  />
                </div>

                <div className="coffee-content">
                  <h3>{coffee.title}</h3>
                  <p className="coffee-description">{coffee.description}</p>

                  <div className="ingredients-section">
                    <strong>Bahan-bahan:</strong>
                    <div className="ingredients-list">
                      {coffee.ingredients?.map((ingredient, idx) => (
                        <span key={idx} className="ingredient-badge">
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="coffee-id">
                    <small>ID: #{coffee.id}</small>
                  </div>
                  <button
                    className="coffee-order-button"
                    onClick={() => navigate(`/checkout/${coffee.id}`)}
                  >
                    Pesan Kopi
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
