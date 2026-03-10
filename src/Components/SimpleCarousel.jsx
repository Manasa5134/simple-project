import React, { useState, useEffect } from "react";

const SimpleCarousel = ({ images = [] }) => {
  const [index, setIndex] = useState(0);

  // ✅ AUTO SLIDE ONLY IF IMAGES EXIST
  useEffect(() => {
    if (!images || images.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [images]);

  // ✅ SAFETY CHECK (PREVENTS YOUR ERROR)
  if (!images || images.length === 0) {
    return (
      <div style={{ ...styles.container, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "#777" }}>No images available</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <img src={images[index]} alt="carousel" style={styles.image} />

      <div style={styles.dots}>
        {images.map((_, i) => (
          <span
            key={i}
            style={{
              ...styles.dot,
              backgroundColor: i === index ? "#0b7a66" : "#ccc",
            }}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    height: "200px",
    borderRadius: "12px",
    overflow: "hidden",
    position: "relative",
    background: "#f1f5f9",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  dots: {
    position: "absolute",
    bottom: "8px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    gap: "6px",
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    display: "inline-block",
  },
};

export default SimpleCarousel;
