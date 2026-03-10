import React, { useState, useEffect } from "react";
import "../css/home.css";
import waste from "../images/waste.jpg";
import home1 from "../images/home.jpg";
import home2 from "../images/home1.jpeg";
import home3 from "../images/home2.webp";
import { Link } from "react-router-dom";
import { FaRecycle } from "react-icons/fa";

const images = [home1, home2, home3];

const Home = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-wrapper">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo-container">
          <img src={waste} alt="Logo" className="logo pulse" />
          <h1 className="brand-name">Waste2Wealth</h1>
        </div>
        <nav>
          <a href="#" className="active">
            Home
          </a>
          <Link to="/login" className="btn-login">
            Login
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-card">
          <div className="hero-text">
            <h2 className="hero-title">
              <FaRecycle className="recycle-icon" /> Welcome to{" "}
              <span>Waste2Wealth</span>
            </h2>

            <p className="hero-desc">
              Waste2Wealth is a platform that transforms waste into opportunity.
              We aim to encourage people to reuse, recycle, and recreate by
              turning discarded items into valuable, eco-friendly products. It’s
              not just about reducing waste — it’s about changing perspectives
              and promoting sustainable innovation for a better tomorrow.
            </p>
          </div>

          <div className="hero-carousel">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt="Recycling"
                className={`carousel-img ${
                  index === current ? "active" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          Turning everyday waste into valuable ideas. Join us in building a
          cleaner, greener future.
        </p>
        <div className="footer-icons">♻️ 🌱 🌍</div>
        <p>© 2025 Waste2Wealth</p>
      </footer>
    </div>
  );
};

export default Home;
