import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Counselors.css";

// Extended counselor data
const counselors = [
  { name: "Alice Johnson", career: "Technology", email: "alice@careerguide.com" },
  { name: "Bob Smith", career: "Healthcare", email: "bob@careerguide.com" },
  { name: "Clara Lee", career: "Business", email: "clara@careerguide.com" },
  { name: "David Kim", career: "Engineering", email: "david@careerguide.com" },
  { name: "Eva Brown", career: "Arts & Design", email: "eva@careerguide.com" },

  // Added counselors
  { name: "Michael Carter", career: "Technology", email: "michael@careerguide.com" },
  { name: "Sophia Wilson", career: "Healthcare", email: "sophia@careerguide.com" },
  { name: "Jason Miller", career: "Engineering", email: "jason@careerguide.com" },
  { name: "Ava Davis", career: "Science & Research", email: "ava@careerguide.com" },
  { name: "Oliver Martinez", career: "Sports & Fitness", email: "oliver@careerguide.com" }
];

const Counselors = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCareer, setSelectedCareer] = useState("");

  // Extract unique careers for dropdown
  const careers = [...new Set(counselors.map((c) => c.career))];

  // Filter based on search + dropdown
  const filteredCounselors = counselors.filter((counselor) => {
    const matchesName = counselor.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCareer = selectedCareer ? counselor.career === selectedCareer : true;
    return matchesName && matchesCareer;
  });

  return (
    <div className="counselors-container">
      <h1>Find a Career Counselor</h1>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={selectedCareer} onChange={(e) => setSelectedCareer(e.target.value)}>
          <option value="">All Careers</option>
          {careers.map((career, idx) => (
            <option key={idx} value={career}>
              {career}
            </option>
          ))}
        </select>
      </div>

      {/* Counselor List */}
      <div className="counselors-list">
        {filteredCounselors.length > 0 ? (
          filteredCounselors.map((c, index) => (
            <div key={index} className="counselor-card">
              <div className="counselor-info">
                <h3>{c.name}</h3>
                <p className="career">Expert in: {c.career}</p>
                <p className="email">Email: {c.email}</p>
              </div>
              <button className="contact-btn" onClick={() => navigate("/contact")}>
                Book Appointment
              </button>
            </div>
          ))
        ) : (
          <p>No counselors found.</p>
        )}
      </div>
    </div>
  );
};

export default Counselors;
