// DashboardCard.jsx
import React from "react";
import "./StudentDashboard.css";

const DashboardCard = ({ title, text, buttonText, onClick }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="card-btn" onClick={onClick}>
        {buttonText}
      </button>
    </div>
  );
};

export default DashboardCard;
