import React from "react";
import "./StudentDashboard.css";

const StudentDashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <button className="logout-btn">Logout</button>
      </div>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Upcoming Classes</h3>
          <p>No classes scheduled yet.</p>
          <button className="card-btn">View Calendar</button>
        </div>

        <div className="card">
          <h3>Messages</h3>
          <p>You have 2 unread messages.</p>
          <button className="card-btn">Open Messages</button>
        </div>

        <div className="card">
          <h3>Career Resources</h3>
          <p>Explore resources for career guidance.</p>
          <button className="card-btn">View Resources</button>
        </div>

        <div className="card">
          <h3>Appointments</h3>
          <p>Check appointments with counselors.</p>
          <button className="card-btn">View Appointments</button>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
