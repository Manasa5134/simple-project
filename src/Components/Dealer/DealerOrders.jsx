import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../../css/dealerOrders.css";

const DealerOrders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  // Fetch orders
  const fetchOrders = () => {
    fetch("http://localhost:5000/dealer/orders", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setOrders(data || []))
      .catch(() => setOrders([]));
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  // Cancel order
  const cancelOrder = async (orderId) => {
    const result = await Swal.fire({
      title: "Cancel this order?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      confirmButtonText: "Yes, Cancel",
    });

    if (!result.isConfirmed) return;

    await fetch(`http://localhost:5000/dealer/cancel-order/${orderId}`, {
      method: "PUT",
      credentials: "include",
    });

    Swal.fire("Cancelled!", "Order has been cancelled.", "success");
    fetchOrders();
  };

  // Order progress step
  const getStep = (status) => {
    const s = status.toLowerCase();
    if (s === "pending") return 1;
    if (s === "confirmed") return 2;
    if (s === "delivered") return 3;
    return 0;
  };

  return (
    <div className="dealer-orders-page">
      <div className="orders-card">
        <button
          className="back-btn"
          onClick={() => navigate("/dealer/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h2 className="page-title">My Orders</h2>

        <div className="orders-scroll">
          {orders.length === 0 && (
            <p className="no-data">No orders found</p>
          )}

          {orders.map((o) => {
            const status = o.status.toLowerCase(); // 🔑 FIX
            const step = getStep(o.status);

            return (
              <div className="order-card" key={o.order_id}>
                {/* HEADER */}
                <div className="order-header">
                  <div>
                    <h4>Order #{o.order_id}</h4>
                    <span className={`badge ${status}`}>
                      {o.status}
                    </span>
                  </div>

                  <div className="order-actions">
                    <span className="amount">₹{o.order_total}</span>

                    <button
                      className={`cancel-btn ${
                        status !== "pending" ? "disabled" : ""
                      }`}
                      disabled={status !== "pending"}
                      onClick={() => cancelOrder(o.order_id)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>

                {/* PROGRESS */}
                {status !== "cancelled" && (
                  <div className="progress">
                    <span className={step >= 1 ? "done" : ""}>Pending</span>
                    <span className={step >= 2 ? "done" : ""}>Confirmed</span>
                    <span className={step >= 3 ? "done" : ""}>Delivered</span>
                  </div>
                )}

                {/* ITEMS */}
                <div className="items">
                  <div className="items-header">
                    <span>Product</span>
                    <span>Quantity</span>
                    <span>Total</span>
                  </div>

                  {o.items.map((i, idx) => (
                    <div className="item-row" key={idx}>
                      <span>{i.product_name}</span>
                      <span>
                        {i.quantity} × ₹{i.price}
                      </span>
                      <b>₹{i.quantity * i.price}</b>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DealerOrders;
