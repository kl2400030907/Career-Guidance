import React from "react";
import { useNavigate } from "react-router-dom";
import "./CareerOpportunities.css";

const careers = [
  { title: "Technology", desc: "Software, AI, data science, cloud computing." },
  { title: "Healthcare", desc: "Nursing, medical research, biotechnology." },
  { title: "Business", desc: "Management, finance, marketing, entrepreneurship." },
  { title: "Engineering", desc: "Civil, mechanical, electrical, chemical engineering." },
  { title: "Arts & Design", desc: "Graphic design, animation, creative arts." },
  { title: "Education", desc: "Teaching, mentoring, educational content creation." },
  { title: "Law & Legal", desc: "Lawyers, paralegals, legal research, consultancy." },
  { title: "Hospitality & Tourism", desc: "Hotels, travel, events, tourism management." },
  { title: "Science & Research", desc: "Biology, chemistry, physics, environmental research." },
  { title: "Sports & Fitness", desc: "Athletes, coaches, fitness trainers, physiotherapy." },
];

const CareerOpportunities = () => {
  const navigate = useNavigate();

  const handleCareerClick = (careerTitle) => {
    // Redirect to Resources page with career type in query params
    navigate(`/resources?career=${encodeURIComponent(careerTitle)}`);
  };

  return (
    <div className="career-container">
      <section className="career-hero">
        <h1>Explore Career Opportunities</h1>
        <p>Click on a career to find resources and jobs suited for you.</p>
      </section>

      <section className="career-cards-section">
        <div className="career-cards">
          {careers.map((career, index) => (
            <div
              key={index}
              className="career-card"
              onClick={() => handleCareerClick(career.title)}
            >
              <h3>{career.title}</h3>
              <p>{career.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CareerOpportunities;
