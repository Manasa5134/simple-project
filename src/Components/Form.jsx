import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import Swal from "sweetalert2";
import "../css/form.css";
import waste from "../images/waste.jpg";
import loginImg from "../images/login.jpg";

const Form = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const username = e.target.username.value.trim();
    const password = e.target.password.value.trim();

    if (!username || !password) {
      Swal.fire({
        title: "Both Username and Password are required!",
        icon: "error",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 2000,
      });
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        Swal.fire({
          title: data.message || "Login failed",
          icon: "error",
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 2000,
        });
        return;
      }

      localStorage.setItem("user_id", data.user_id);
      localStorage.setItem("username", data.username);
      localStorage.setItem("role", data.role);
      localStorage.setItem("isLoggedIn", "true");

      Swal.fire({
        title: "Login Successful!",
        icon: "success",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 1500,
      });

      setTimeout(() => {
        if (data.role === "user") navigate("/index");
        else if (data.role === "dealer") navigate("/dealer/dashboard");
        else if (data.role === "admin") navigate("/admin/dashboard");
        else navigate("/login");
      }, 1500);

    } catch (error) {
      Swal.fire({
        title: "Server error. Check if Flask is running.",
        icon: "error",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 2000,
      });
    }
  };

  return (
    <div className="login-body">
      <div className="login-header">
        <img src={waste} alt="Logo" className="login-logo" />
        <h1>
          Waste2Wealth <span>Login Form</span>
        </h1>
      </div>

      <div className="login-container">
        <div className="login-image">
          <img src={loginImg} alt="Waste Recycling" />
        </div>

        <div className="login-form">
          <h2>Your Ideas Can Save the Planet!</h2>

          <form onSubmit={handleSubmit}>
            <div className="login-input-group">
              <FaUser className="login-input-icon" />
              <input type="text" name="username" placeholder="Enter Username" />
            </div>

            <div className="login-input-group">
              <FaLock className="login-input-icon" />
              <input type="password" name="password" placeholder="Enter Password" />
            </div>

            <button type="submit">Login</button>
          </form>

          <p className="login-switch">
            Don’t have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Form;
