import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          We are dedicated to helping students and professionals find their ideal
          career path through personalized guidance, expert counseling, and
          curated opportunities.
        </p>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is to empower individuals to make informed career
          decisions. We believe everyone deserves access to the right
          information, mentorship, and tools to build a successful future.
        </p>
      </section>

      <section className="about-values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Guidance"
            />
            <h3>Guidance</h3>
            <p>We provide reliable and data-driven career insights.</p>
          </div>
          <div className="value-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4359/4359953.png"
              alt="Support"
            />
            <h3>Support</h3>
            <p>Our counselors and mentors are here to guide you every step of the way.</p>
          </div>
          <div className="value-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2721/2721297.png"
              alt="Innovation"
            />
            <h3>Innovation</h3>
            <p>We leverage technology to simplify career exploration and learning.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
