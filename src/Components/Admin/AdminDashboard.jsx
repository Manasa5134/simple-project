import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bar, Pie, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import "../../css/dashboard.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [showProgress, setShowProgress] = useState(false);

  /* ================= CHART OPTIONS ================= */

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1200,
      easing: "easeOutQuart"
    },
    plugins: {
      legend: {
        position: "top",
        labels: { boxWidth: 14 }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 50 }
      }
    }
  };

  /* ================= BAR CHART ================= */

  const wasteBarData = {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ],
    datasets: [
      {
        label: "Total Waste (kg)",
        data: [180, 240, 210, 280, 260, 300, 290, 310, 270, 320, 340, 360],
        backgroundColor: [
          "#38bdf8", "#22c55e", "#f59e0b", "#6366f1",
          "#ec4899", "#14b8a6", "#f97316", "#84cc16",
          "#0ea5e9", "#a855f7", "#ef4444", "#10b981"
        ],
        borderRadius: 6
      }
    ]
  };

  /* ================= WASTE CATEGORY PIE ================= */

  const wasteCategoryData = {
    labels: [
      "Plastic",
      "Paper",
      "Glass",
      "E-Waste",
      "Hospital",
      "Metal",
      "Organic",
      "Inorganic"
    ],
    datasets: [
      {
        data: [120, 90, 70, 60, 45, 80, 140, 110],
        backgroundColor: [
          "#f59e0b",
          "#fde047",
          "#38bdf8",
          "#6366f1",
          "#ef4444",
          "#64748b",
          "#22c55e",
          "#94a3b8"
        ]
      }
    ]
  };

  /* ================= IDEA STATUS ================= */

  const ideaStatusData = {
    labels: ["Approved", "Pending", "Rejected"],
    datasets: [
      {
        data: [1259, 845, 330],
        backgroundColor: ["#22c55e", "#facc15", "#ef4444"],
        cutout: "70%"
      }
    ]
  };

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="adm-dashboard-wrapper">
      {/* ================= SIDEBAR ================= */}
      <aside className="adm-sidebar">
        <div className="adm-profile">
          <div className="adm-avatar">A</div>
          <h3>ADMIN</h3>
          <p>admin@company.com</p>
        </div>

        <ul className="adm-menu">
          <li className="active">Dashboard</li>
          <li onClick={() => navigate("/admin/ideas")}>Manage Ideas</li>
          <li onClick={() => navigate("/admin/orders")}>View Orders</li>
        </ul>

        <button className="adm-logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="adm-main">
        <h2 className="adm-heading">Admin Dashboard</h2>

        {/* TOP CARDS */}
        <div className="adm-cards">
          <div className="adm-card">Waste Collected <h3>628 kg</h3></div>
          <div className="adm-card">Total Ideas <h3>2434</h3></div>
          <div className="adm-card">Ideas Approved <h3>1259</h3></div>
          <div className="adm-card">Impact Score <h3>8.5 ⭐</h3></div>
        </div>

        {/* BAR + PROGRESS */}
        <div className="adm-content">
          <div className="adm-box">
            <h4>Monthly Waste Collection</h4>
            <div className="adm-bar-wrapper">
              <Bar data={wasteBarData} options={chartOptions} />
            </div>
          </div>

          <div className="adm-box">
            <h4>Recycling Progress</h4>
            <div className="adm-circle">45%</div>
            <p style={{ textAlign: "center" }}>Successfully recycled</p>
            <button
              className="adm-btn"
              onClick={() => setShowProgress(true)}
            >
              Check Now
            </button>
          </div>
        </div>

        {/* PIE + DOUGHNUT */}
        <div className="adm-content">
          <div className="adm-box">
            <h4>Waste Categories</h4>
            <div className="adm-chart-wrapper">
              <Pie data={wasteCategoryData} />
            </div>
          </div>

          <div className="adm-box">
            <h4>Idea Status</h4>
            <div className="adm-chart-wrapper">
              <Doughnut data={ideaStatusData} />
            </div>
          </div>
        </div>

        {/* ACTIVITY + BENEFITS */}
        <div className="adm-content">
          <div className="adm-box">
            <h4>Recent Activities</h4>
            <ul>
              <li>♻️ Recycling idea approved</li>
              <li>🗑️ 25kg plastic collected</li>
              <li>💡 New idea submitted</li>
              <li>📦 Order completed</li>
            </ul>
          </div>

          <div className="adm-box">
            <h4>Environmental Benefits</h4>
            <ul>
              <li>🌱 CO₂ Reduced – 320kg</li>
              <li>🌳 Trees Saved – 78</li>
              <li>💧 Water Saved – 12,000L</li>
            </ul>
          </div>
        </div>

        {/* ================= MODAL ================= */}
        {showProgress && (
          <div
            className="adm-modal-overlay"
            onClick={() => setShowProgress(false)}
          >
            <div
              className="adm-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <h3>♻ Recycling Progress</h3>
              <p style={{ margin: "10px 0" }}>
                45% of collected waste has been successfully recycled.
              </p>

              <div className="adm-progress-bar">
                <div className="adm-progress-fill"></div>
              </div>

              <button
                className="adm-btn"
                style={{ marginTop: "15px" }}
                onClick={() => setShowProgress(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
