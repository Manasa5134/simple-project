import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/index.css";
import wasteInfo from "../data/WasteData";
import WasteInfoCard from "../Components/WasteInfoCard";
import SimpleCarousel from "../Components/SimpleCarousel";

const Index = () => {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "User";
  const loggedInUserId = Number(localStorage.getItem("user_id"));

  const [waste, setWaste] = useState("");
  const [idea, setIdea] = useState("");
  const [ideas, setIdeas] = useState([]);

  /* ================= LOAD IDEAS ================= */
  useEffect(() => {
    fetch("http://localhost:5000/get-ideas", { credentials: "include" })
      .then((res) => res.json())
      .then(setIdeas)
      .catch(() => Swal.fire("Backend not reachable", "", "error"));
  }, []);

  /* ================= WASTE SELECT ================= */
  const handleCardClick = (type, color) => {
    setWaste(type);
    Swal.fire({
      title: `${type} selected!`,
      toast: true,
      position: "top-end",
      timer: 1500,
      showConfirmButton: false,
      background: color,
      color: "#fff",
    });
  };

  /* ================= SUBMIT IDEA ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!waste || !idea) {
      Swal.fire("Fill all fields!", "", "error");
      return;
    }

    const res = await fetch("http://localhost:5000/add-idea", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        waste_type: waste,
        title: waste,
        description: idea,
      }),
    });

    if (res.ok) {
      Swal.fire("Idea Submitted!", "", "success");
      setIdea("");
      setWaste("");

      const updated = await fetch("http://localhost:5000/get-ideas", {
        credentials: "include",
      }).then((r) => r.json());

      setIdeas(updated);
    }
  };

  /* ================= DELETE ================= */
  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete this idea?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
    }).then((res) => {
      if (res.isConfirmed) {
        fetch(`http://localhost:5000/delete-idea/${id}`, {
          method: "DELETE",
          credentials: "include",
        }).then(() => {
          setIdeas((prev) => prev.filter((i) => i.id !== id));
          Swal.fire("Deleted!", "", "success");
        });
      }
    });
  };

  /* ================= EDIT ================= */
  const handleEdit = (id) => {
    navigate(`/update/${id}`);
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="index-page">
      <div className="dashboard">

        {/* LEFT PANEL */}
        <div className="waste-panel">
          <h2 className="panel-title">Select Waste Category ♻️</h2>

          <div className="category-grid">
            {[
              { type: "Plastic", icons: "🧴🛍️" },
              { type: "Paper", icons: "📄📦" },
              { type: "Glass", icons: "🍾🫙" },
              { type: "E-Waste", icons: "💻📱" },
              { type: "Hospital", icons: "💉🧤" },
              { type: "Metal", icons: "⚙️🥫" },
              { type: "Organic", icons: "🍎🌿" },
              { type: "Inorganic", icons: "🧱🪨" },
            ].map((cat, i) => (
              <div
                key={i}
                className="category-card"
                onClick={() => handleCardClick(cat.type, "#059669")}
              >
                <div className="card-icon">{cat.icons}</div>
                <h3>{cat.type}</h3>
              </div>
            ))}
          </div>

          <button className="logout-btn-left" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">
          <h2>Welcome, {username}</h2>
          <h1 className="app-title">Waste2Wealth</h1>

          <SimpleCarousel />

          <div className="idea-center">
            <form onSubmit={handleSubmit} className="idea-form">
              <input
                placeholder="Waste type"
                value={waste}
                onChange={(e) => setWaste(e.target.value)}
              />
              <textarea
                placeholder="Share your idea..."
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
              />
              <button type="submit">Submit 💡</button>
            </form>
          </div>

          {waste && wasteInfo[waste] && (
            <WasteInfoCard data={wasteInfo[waste]} />
          )}

          <h2 className="ideas-heading">Community Ideas</h2>

          <div className="ideas-list">
            {ideas.map((item) => {
              const isOwner = item.user_id === loggedInUserId;

              return (
                <div className="idea-tile" key={item.id}>
                  <div>
                    <h3>{item.waste_type}</h3>
                    <p>{item.description}</p>
                  </div>

                  {isOwner && (
                    <div className="tile-actions">
                      <button
                        className="icon edit"
                        onClick={() => handleEdit(item.id)}
                        title="Edit"
                      >
                        ✏️
                      </button>

                      <button
                        className="icon delete"
                        onClick={() => handleDelete(item.id)}
                        title="Delete"
                      >
                        🗑
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
