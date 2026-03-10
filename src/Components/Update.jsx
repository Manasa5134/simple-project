import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/update.css";

const Update = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [waste, setWaste] = useState("");
  const [idea, setIdea] = useState("");

  const loggedInUserId = Number(localStorage.getItem("user_id"));

  /* ================= LOAD SINGLE IDEA ================= */
  useEffect(() => {
    fetch("http://localhost:5000/get-ideas", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((ideas) => {
        const existingIdea = ideas.find(
          (item) => item.id === Number(id)
        );

        if (!existingIdea) {
          Swal.fire("Idea not found!", "", "error");
          navigate("/index");
          return;
        }

        // ✅ OWNER CHECK (FIXED)
        if (existingIdea.user_id !== loggedInUserId) {
          Swal.fire("You are not allowed to edit this idea!", "", "error");
          navigate("/index");
          return;
        }

        setWaste(existingIdea.waste_type);
        setIdea(existingIdea.description);
      })
      .catch(() => {
        Swal.fire("Failed to load idea!", "", "error");
        navigate("/index");
      });
  }, [id, navigate, loggedInUserId]);

  /* ================= UPDATE IDEA ================= */
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!waste.trim() || !idea.trim()) {
      Swal.fire("Please fill all fields!", "", "warning");
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:5000/edit-idea/${id}`,
        {
          method: "PUT",
          credentials: "include", // 🔥 REQUIRED
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            waste_type: waste,
            title: waste,
            description: idea,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        Swal.fire({
          title: "Idea Updated!",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });

        setTimeout(() => navigate("/index"), 1200);
      } else {
        Swal.fire(data.message || "Update failed!", "", "error");
      }
    } catch (err) {
      Swal.fire("Backend not reachable!", "", "error");
    }
  };

  return (
    <div className="update-page">
      <div className="update-container">
        <h2>Edit Idea</h2>

        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={waste}
            onChange={(e) => setWaste(e.target.value)}
            placeholder="Waste type"
            required
          />

          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Update your idea..."
            required
          />

          <button type="submit">Update 💡</button>
        </form>
      </div>
    </div>
  );
};

export default Update;
