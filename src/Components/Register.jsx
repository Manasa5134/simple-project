import React, { useState } from "react";
import styles from "../css/register.module.css";
import Swal from "sweetalert2";
import axios from "axios";
import { FaUser, FaLock, FaEnvelope, FaBuilding } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import logo from "../images/waste.jpg";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
    role: "user",
    business_name: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:5000/register", {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        business_name:
          formData.role === "dealer" ? formData.business_name : null,
      });

      Swal.fire({
        icon: "success",
        title: "Registered Successfully",
        toast: true,
        position: "top-end",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      Swal.fire(
        "Registration Failed",
        error.response?.data?.message || "Server Error",
        "error"
      );
    }
  };

  return (
    <div className={styles.registerPage}>
      <div className={styles.registerCard}>

        {/* LEFT PANEL */}
        <div className={styles.leftPanel}>
          <img src={logo} alt="Waste2Wealth" />
          <h2>Turn Waste into Wealth ♻️</h2>
          <p>Join users and dealers creating sustainable products.</p>
        </div>

        {/* RIGHT PANEL */}
        <div className={styles.rightPanel}>
          <h1 className={styles.heading}>
            Create Account
            <span className={styles.headingSub}>
              | Register to Waste2Wealth
            </span>
          </h1>

          <form onSubmit={handleSubmit} className={styles.form}>

            <div className={styles.inputBox}>
              <FaUser />
              <input name="username" placeholder="Username" onChange={handleChange} required />
            </div>

            <div className={styles.inputBox}>
              <FaEnvelope />
              <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
            </div>

            <div className={styles.inputBox}>
              <FaLock />
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
            </div>

            <div className={styles.inputBox}>
              <FaLock />
              <input type="password" name="confirm_password" placeholder="Confirm Password" onChange={handleChange} required />
            </div>

            <div className={styles.inputBox}>
              <select name="role" value={formData.role} onChange={handleChange} className={styles.select}>
                <option value="user">👤 User</option>
                <option value="dealer">🏭 Dealer</option>
              </select>
            </div>

            {formData.role === "dealer" && (
              <div className={styles.inputBox}>
                <FaBuilding />
                <input name="business_name" placeholder="Business Name" onChange={handleChange} required />
              </div>
            )}

            <button type="submit" className={styles.registerBtn}>
              Register
            </button>
          </form>

          <p className={styles.loginText}>
            Already registered? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
