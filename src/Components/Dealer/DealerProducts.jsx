import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import "../../css/dealerProducts.css";

const DealerProducts = () => {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/dealer/products", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch(() =>
        Swal.fire("Error", "Failed to load products", "error")
      );
  }, []);

  /* 🔍 Search */
  const filteredProducts = products.filter((p) =>
    p.product_name.toLowerCase().includes(search.toLowerCase())
  );

  /* 🛒 Confirm + Place Order */
  const placeOrder = async (product) => {
    const qty = quantities[product.id] || 1;

    const confirm = await Swal.fire({
      title: "Confirm Order?",
      text: `Order ${qty} x ${product.product_name}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#059669",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Place Order",
    });

    if (!confirm.isConfirmed) return;

    try {
      await fetch("http://localhost:5000/dealer/place-order", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [
            {
              product_name: product.product_name,
              price: product.price,
              quantity: qty,
            },
          ],
        }),
      });

      Swal.fire("Success", "Order placed successfully", "success");
    } catch {
      Swal.fire("Error", "Order failed", "error");
    }
  };

  return (
    <div className="dealer-products-page">
      <div className="products-card">
        {/* 🔙 Back to Dashboard */}
        <button
          className="back-btn"
          onClick={() => navigate("/dealer/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <h2>Products Made from Waste</h2>

        {/* 🔍 Search */}
        <input
          type="text"
          placeholder="Search product..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Order</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((p) => {
              const qty = quantities[p.id] || 1;
              return (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td className="product-name">{p.product_name}</td>
                  <td>₹{p.price}</td>

                  <td>
                    <input
                      type="number"
                      min="1"
                      className="qty-input"
                      value={qty}
                      onChange={(e) =>
                        setQuantities({
                          ...quantities,
                          [p.id]: Number(e.target.value),
                        })
                      }
                    />
                  </td>

                  <td className="total-price">₹{p.price * qty}</td>

                  <td>
                    <button
                      className="order-btn"
                      onClick={() => placeOrder(p)}
                    >
                      Place Order
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <p className="no-data">No products found</p>
        )}
      </div>
    </div>
  );
};

export default DealerProducts;
