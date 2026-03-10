import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../css/adminIdeas.css";
import ideaImg from "../../images/ideas.png";
import Swal from "sweetalert2";

const AdminIdeas = () => {
  const navigate = useNavigate();

  const [ideas, setIdeas] = useState([]);
  const [price, setPrice] = useState({});
  const [productName, setProductName] = useState({});

  /* 🔹 FETCH IDEAS */
  const loadIdeas = () => {
    fetch("http://localhost:5000/admin/ideas", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        setIdeas(data);

        // ✅ AUTO-FILL PRODUCT NAME
        const autoNames = {};
        data.forEach((i) => {
          autoNames[i.id] = `${i.title} - ${i.description}`;
        });
        setProductName(autoNames);
      })
      .catch(() => setIdeas([]));
  };

  useEffect(() => {
    loadIdeas();
  }, []);

  /* 🔹 CONVERT IDEA → PRODUCT */
  const convertToProduct = (ideaId) => {
    if (!productName[ideaId]?.trim()) {
      Swal.fire("Product name required", "Enter product name", "warning");
      return;
    }

    if (!price[ideaId]) {
      Swal.fire("Price required", "Enter price first", "warning");
      return;
    }

    Swal.fire({
      title: "Convert this idea?",
      text: "This will create a product",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#22c55e",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/admin/idea-to-product/${ideaId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            product_name: productName[ideaId],
            price: price[ideaId],
          }),
        })
          .then((res) => {
            if (!res.ok) throw new Error();
            Swal.fire("Converted!", "Product created", "success");
            loadIdeas();
          })
          .catch(() =>
            Swal.fire("Error", "Conversion failed", "error")
          );
      }
    });
  };

  /* 🔹 DELETE IDEA */
  const deleteIdea = (ideaId) => {
    Swal.fire({
      title: "Delete this idea?",
      text: "This action is permanent",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/admin/delete-idea/${ideaId}`, {
          method: "DELETE",
          credentials: "include",
        })
          .then((res) => {
            if (!res.ok) throw new Error();
            Swal.fire("Deleted!", "Idea removed", "success");
            loadIdeas();
          })
          .catch(() =>
            Swal.fire("Error", "Delete failed", "error")
          );
      }
    });
  };

  return (
    <div className="admIdeas-scrollRoot">
      <div className="admIdeas-page">

        {/* HEADER */}
        <div className="admIdeas-header">
          <div className="admIdeas-headerLeft">
            <button
              className="admIdeas-backBtn"
              onClick={() => navigate("/admin/dashboard")}
            >
              ← Dashboard
            </button>

            <span className="admIdeas-badge">ADMIN</span>
            <h2>Submitted Ideas</h2>
            <p>Review, price and convert ideas into products</p>
          </div>

          <div className="admIdeas-headerRight">
            <img src={ideaImg} alt="Ideas" />
          </div>
        </div>

        {/* TABLE */}
        <div className="admIdeas-tableCard">
          <table className="admIdeas-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Idea</th>
                <th>Description</th>
                <th>Product Name</th>
                <th>Price (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {ideas.length === 0 ? (
                <tr>
                  <td colSpan="6" className="admIdeas-empty">
                    No ideas submitted yet
                  </td>
                </tr>
              ) : (
                ideas.map((i) => (
                  <tr key={i.id}>
                    <td>{i.id}</td>
                    <td className="bold">{i.title}</td>
                    <td>{i.description}</td>

                    {/* PRODUCT NAME */}
                    <td>
                      <input
                        type="text"
                        className="admIdeas-textInput"
                        value={productName[i.id] || ""}
                        onChange={(e) =>
                          setProductName({
                            ...productName,
                            [i.id]: e.target.value,
                          })
                        }
                      />
                    </td>

                    {/* PRICE */}
                    <td>
                      <input
                        type="number"
                        className="admIdeas-priceInput"
                        placeholder="₹ Price"
                        onChange={(e) =>
                          setPrice({
                            ...price,
                            [i.id]: e.target.value,
                          })
                        }
                      />
                    </td>

                    <td className="admIdeas-actions">
                      <button
                        className="admIdeas-convertBtn"
                        onClick={() => convertToProduct(i.id)}
                      >
                        Convert
                      </button>
                      <button
                        className="admIdeas-deleteBtn"
                        onClick={() => deleteIdea(i.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AdminIdeas;
