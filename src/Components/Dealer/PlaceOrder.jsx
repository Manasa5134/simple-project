import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const PlaceOrder = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ MUST contain product_id
  const [cart, setCart] = useState(
    (location.state?.cart || []).map(item => ({
      product_id: item.id,            // 🔥 REQUIRED
      product_name: item.product_name,
      quantity: item.quantity || 1
    }))
  );

  const handleQuantityChange = (index, value) => {
    const updated = [...cart];
    updated[index].quantity = value < 1 ? 1 : value;
    setCart(updated);
  };

  const handleConfirmOrder = async () => {
    if (cart.length === 0) {
      Swal.fire("Cart is empty", "", "error");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/dealer/place-order",
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
            items: cart.map(item => ({
                product_name: item.product_name,
                price: item.price,
                quantity: item.quantity
            }))
          })

        }
      );

      const data = await response.json();

      if (response.ok) {
        Swal.fire("Order placed successfully!", "", "success");
        navigate("/dealer/orders");
      } else {
        Swal.fire(data.message || "Order failed", "", "error");
      }
    } catch (err) {
      Swal.fire("Backend not reachable", "", "error");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Place Order</h2>

      {cart.map((item, i) => (
        <div key={i} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          <p><strong>{item.product_name}</strong></p>

          <label>
            Quantity:&nbsp;
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={e => handleQuantityChange(i, Number(e.target.value))}
            />
          </label>
        </div>
      ))}

      <button onClick={handleConfirmOrder}>Confirm Order</button>
    </div>
  );
};

export default PlaceOrder;
