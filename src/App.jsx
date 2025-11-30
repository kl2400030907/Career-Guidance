// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import CareerOpportunities from "./pages/CareerOpportunities";
import CareerHighlights from "./pages/CareerHighlights";
import About from "./pages/About";
import Resources from "./pages/Resources";
import Counselors from "./pages/Counselors";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Dashboards
import CounselorDashboard from "./pages/CounselorDashboard";
import StudentDashboard from "./pages/StudentDashboard";

import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route
          path="/careers"
          element={
            <>
              <CareerOpportunities />
              <CareerHighlights />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/counselors" element={<Counselors />} />
        <Route path="/contact" element={<Contact />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboards */}
        <Route path="/counselor-dashboard" element={<CounselorDashboard />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
