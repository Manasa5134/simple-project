import React from "react";
import "../css/index.css";

const WasteInfoCard = ({ data }) => {
  if (!data) return null;

  return (
    <div className="waste-info-card">
      <h2 className="waste-title">♻ {data.title}</h2>

      <p className="waste-description">{data.description}</p>

      {data.images && data.images.length > 0 && (
        <div className="image-row">
          {data.images.slice(0, 3).map((img, index) => (
            <img key={index} src={img} alt="waste" />
          ))}
        </div>
      )}

      {data.ideas && data.ideas.length > 0 && (
        <>
          <h3 className="ideas-subheading">
            ✨ Creative Ideas You Can Build
          </h3>

          <div className="ideas-chip-grid">
            {data.ideas.map((idea, index) => (
              <div className="idea-chip" key={index}>
                <span className="idea-icon">💡</span>
                <span>{idea}</span>
              </div>
            ))}
          </div>

        </>
      )}
    </div>
  );
};

export default WasteInfoCard;
