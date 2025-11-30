import React from "react";
import { motion } from "framer-motion";
import "./CounselorNavbar.css";

const CounselorNavbar = () => {
  return (
    <motion.nav
      className="counselor-navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="navbar-logo">
        <span className="logo-main">Career</span>
        <span className="logo-accent">Guide</span>
        <span className="role-badge">Counselor</span>
      </div>

      <ul className="navbar-links">
        <li>Dashboard</li>
        <li>Appointments</li>
        <li>Messages</li>
        <li>Profile</li>
        <li>Logout</li>
      </ul>
    </motion.nav>
  );
};

export default CounselorNavbar;
