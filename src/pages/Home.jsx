import React from "react";
import "./Home.css";

const careers = [
  {
    title: "💻 Technology",
    desc: "Build the future using software, AI, cybersecurity, and cloud computing.",
  },
  {
    title: "🩺 Healthcare",
    desc: "Make an impact in nursing, medical research, pharmacy, or biotechnology.",
  },
  {
    title: "📈 Business",
    desc: "Lead companies through management, finance, marketing, and innovation.",
  },
];

const Home = () => {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">
        <h1>Your Career Journey Starts Here</h1>
        <p>
          Discover careers, book counselors, and access verified learning resources — 
          everything you need, all in one place.
        </p>
        <a href="/careers" className="btn-primary">Explore Careers</a>
      </section>

      {/* About Section */}
      <section className="about-section">
        <h2> About the Platform</h2>
        <p>
          Our platform helps students and professionals explore new opportunities,
          choose the right career path, and access guidance from certified mentors.
          Whether you're confused, curious, or ready to level up — we’re here for you. 💡
        </p>
      </section>

      {/* Career Cards Preview */}
      <section className="careers-preview">
        <h2> Popular Career Pathways</h2>
        <div className="cards">
          {careers.map((career, index) => (
            <div key={index} className="card">
              <h3>{career.title}</h3>
              <p>{career.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
