import React from "react";
import { useNavigate } from "react-router-dom";
import "./CounselorDashboard.css";

const CounselorDashboard = () => {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    alert("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>Counselor Dashboard</h2>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>Upcoming Appointments</h3>
          <p>No appointments scheduled yet.</p>
          <button>View Calendar</button>
        </div>

        <div className="dashboard-card">
          <h3>Messages</h3>
          <p>You have 3 unread messages.</p>
          <button>Open Messages</button>
        </div>

        <div className="dashboard-card">
          <h3>Student Requests</h3>
          <p>2 students requested guidance.</p>
          <button>Review Requests</button>
        </div>

        <div className="dashboard-card">
          <h3>Student List</h3>
          <p>Manage or view student progress.</p>
          <button>Open Student List</button>
        </div>

      </div>
    </div>
  );
};

export default CounselorDashboard;
