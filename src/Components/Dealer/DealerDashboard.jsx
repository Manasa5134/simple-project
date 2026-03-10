import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../css/dealerDashboard.css";

const DealerDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/get-user", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.role !== "dealer") {
          navigate("/login");
        }
      })
      .catch(() => navigate("/login"));
  }, [navigate]);

  return (
    <div className="dealer-dashboard">
      <div className="dashboard-card">
        <h2>Dealer Dashboard</h2>
        <p className="welcome-text">Welcome Dealer 👋</p>

        <div className="dashboard-buttons">
          <Link to="/dealer/products" className="dash-link">
            <button className="dash-btn primary">
              View Products Made from Waste
            </button>
          </Link>

          <Link to="/dealer/orders" className="dash-link">
            <button className="dash-btn secondary">
              My Orders
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DealerDashboard;
