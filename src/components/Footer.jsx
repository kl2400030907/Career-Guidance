import React from "react";
import { useNavigate } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            This website provides career guidance, resources, and access to
            professional counselors to help you achieve your career goals.
          </p>
          <button onClick={() => navigate("/about")}>Learn More</button>
        </div>

        <div className="footer-section">
          <h3>Account</h3>
          <button onClick={() => navigate("/login")}>Login</button>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@careerguidance.com</p>
          <p>Phone: +91 9876543210</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 Career Guidance & Counseling. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
