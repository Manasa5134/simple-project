import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../css/adminOrders.css";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/admin/orders", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then(setOrders)
      .catch(() => setOrders([]));
  }, []);

  const updateStatus = (orderId, status) => {
    fetch(`http://localhost:5000/admin/update-order-status/${orderId}`, {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).then(() => {
      // ✅ INSTANT UI UPDATE
      setOrders((prev) =>
        prev.map((o) =>
          o.order_id === orderId ? { ...o, status } : o
        )
      );
    });
  };

  return (
    <div className="admOrders-scrollRoot">
      <div className="admOrders-page">

        {/* 🔙 BACK BUTTON */}
        <button
          onClick={() => navigate("/admin/dashboard")}
          style={{
            marginBottom: "15px",
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "600"
          }}
        >
          ← Back to Dashboard
        </button>

        <h2 className="admOrders-title">Admin – All Orders</h2>
        <p className="admOrders-subtitle">
          Review dealer orders and update status
        </p>

        {orders.length === 0 ? (
          <p className="admOrders-empty">No orders found</p>
        ) : (
          orders.map((o) => (
            <div className="admOrders-card" key={o.order_id}>

              {/* HEADER */}
              <div className="admOrders-cardHeader">
                <div>
                  <h3>Order #{o.order_id}</h3>
                  <span className="admOrders-dealer">
                    Dealer: {o.dealer}
                  </span>
                </div>

                <span className={`admOrders-status ${o.status.toLowerCase()}`}>
                  {o.status}
                </span>
              </div>

              {/* TABLE */}
              <table className="admOrders-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {o.items.map((i, idx) => (
                    <tr key={idx}>
                      <td>{i.product_name}</td>
                      <td>₹{i.price}</td>
                      <td>{i.quantity}</td>
                      <td>₹{i.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* FOOTER */}
              <div className="admOrders-footer">
                <strong>Total: ₹{o.order_total}</strong>

                <select
                  className="admOrders-select"
                  value={o.status}
                  onChange={(e) =>
                    updateStatus(o.order_id, e.target.value)
                  }
                >
                  <option>Pending</option>
                  <option>Confirmed</option>
                  <option>Rejected</option>
                  <option>Delivered</option>
                </select>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
