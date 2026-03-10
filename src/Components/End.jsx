import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import "../css/end.css";

const End = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const firstName = location.state?.first_name || "User";

  useEffect(() => {
    Swal.fire({
      title: `Thank you, ${firstName}!`,
      text: "Your idea has been submitted successfully.",
      icon: "success",
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 4000,
      timerProgressBar: true,
    });
  }, [firstName]);

  return (
    <div className="end-page">
      <div className="end-container">
        <h1>🎉 Thank You, {firstName}!</h1>
        <p>Your idea has been submitted successfully.</p>
        <p>We’ll review it and get back to you soon!</p>

        <button className="btn" onClick={() => navigate("/")}>
          Go Back to Home
        </button>
      </div>
    </div>
  );
};

export default End;
