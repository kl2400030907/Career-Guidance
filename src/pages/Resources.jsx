import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Resources.css";

const allResources = [
  // Technology
  { career: "Technology", name: "AI for Everyone", link: "https://www.coursera.org/learn/ai-for-everyone" },
  { career: "Technology", name: "Full Stack Developer Path", link: "https://www.freecodecamp.org/learn" },
  { career: "Technology", name: "Google Cybersecurity Certificate", link: "https://www.coursera.org/professional-certificates/google-cybersecurity" },
  { career: "Technology", name: "Machine Learning by Andrew Ng", link: "https://www.coursera.org/learn/machine-learning" },
  { career: "Technology", name: "Harvard CS50", link: "https://pll.harvard.edu/course/cs50-introduction-computer-science" },

  // Healthcare
  { career: "Healthcare", name: "Health and Medicine (Khan Academy)", link: "https://www.khanacademy.org/science/health-and-medicine" },
  { career: "Healthcare", name: "Clinical Research Training", link: "https://globalhealthtrainingcenter.tghn.org/elearning/" },
  { career: "Healthcare", name: "Public Health Course", link: "https://www.coursera.org/specializations/public-health" },
  { career: "Healthcare", name: "Human Anatomy", link: "https://www.edx.org/course/anatomy" },

  // Business
  { career: "Business", name: "Business Foundations", link: "https://www.coursera.org/specializations/wharton-business-foundations" },
  { career: "Business", name: "Finance for Beginners", link: "https://www.investopedia.com/finance-4689743" },
  { career: "Business", name: "Google Digital Marketing", link: "https://skillshop.exceedlms.com/student/path/18102-google-digital-marketing-certification" },
  { career: "Business", name: "Entrepreneurship Essentials (Harvard)", link: "https://online.hbs.edu/courses/entrepreneurship-essentials/" },

  // Engineering
  { career: "Engineering", name: "Mechanical Engineering Basics", link: "https://nptel.ac.in/courses/112/106" },
  { career: "Engineering", name: "Electrical Engineering Fundamentals", link: "https://www.edx.org/learn/electrical-engineering" },
  { career: "Engineering", name: "Introduction to Civil Engineering", link: "https://online.stanford.edu/courses/soe-ycivileng-introduction-civil-engineering" },
  { career: "Engineering", name: "Robotics Foundations", link: "https://www.coursera.org/specializations/robotics" },

  // Arts & Design
  { career: "Arts & Design", name: "Canva Design Learning Hub", link: "https://www.canva.com/learn/design/" },
  { career: "Arts & Design", name: "Adobe Creative Cloud Tutorials", link: "https://helpx.adobe.com/creative-cloud/tutorials-explore.html" },
  { career: "Arts & Design", name: "Animation Course", link: "https://www.coursera.org/learn/animation" },
  { career: "Arts & Design", name: "UI/UX Design by Google", link: "https://www.coursera.org/professional-certificates/google-ux-design" },

  // Education
  { career: "Education", name: "Teaching Methods 101", link: "https://www.coursera.org/learn/teaching-methods" },
  { career: "Education", name: "Online Teaching Course", link: "https://www.edx.org/course/online-teaching-course" },
  { career: "Education", name: "Child Development Basics", link: "https://www.coursera.org/specializations/child-development" },

  // Law & Legal
  { career: "Law & Legal", name: "Intro to Law", link: "https://www.coursera.org/learn/law" },
  { career: "Law & Legal", name: "Legal Research Tools", link: "https://www.edx.org/course/legal-research" },
  { career: "Law & Legal", name: "Criminal Law Basics", link: "https://www.coursera.org/learn/criminal-law" },

  // Hospitality & Tourism
  { career: "Hospitality & Tourism", name: "Hotel Management Intro", link: "https://www.coursera.org/learn/hospitality-management" },
  { career: "Hospitality & Tourism", name: "Event Management Basics", link: "https://www.classcentral.com/course/coursera-event-management-19646" },
  { career: "Hospitality & Tourism", name: "Travel & Tourism Studies", link: "https://www.edx.org/course/tourism-management" },

  // Science & Research
  { career: "Science & Research", name: "Biology Research Guide", link: "https://www.khanacademy.org/science/biology" },
  { career: "Science & Research", name: "Climate Science Basics", link: "https://www.edx.org/course/climate-science" },
  { career: "Science & Research", name: "Physics Foundations", link: "https://www.khanacademy.org/science/physics" },

  // Sports & Fitness
  { career: "Sports & Fitness", name: "Fitness Trainer Certification", link: "https://www.coursera.org/learn/exercise-science" },
  { career: "Sports & Fitness", name: "Sports Nutrition Basics", link: "https://www.edx.org/course/sports-nutrition" },
  { career: "Sports & Fitness", name: "Physiotherapy Course", link: "https://www.edx.org/course/physiotherapy" },
];

const Resources = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialCareer = queryParams.get("career") || "";

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCareer, setSelectedCareer] = useState(initialCareer);

  useEffect(() => {
    setSelectedCareer(initialCareer);
  }, [initialCareer]);

  const careers = [...new Set(allResources.map((r) => r.career))];

  const filteredResources = allResources.filter((res) => {
    const matchesCareer = selectedCareer ? res.career === selectedCareer : true;
    const matchesSearch = res.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCareer && matchesSearch;
  });

  return (
    <div className="resources-container">
      <button className="back-btn" onClick={() => navigate("/careers")}>
        ← Back to Careers
      </button>

      <h1>Resources {selectedCareer ? `for ${selectedCareer}` : ""}</h1>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search resources..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            minWidth: "200px",
          }}
        />

        <select
          value={selectedCareer}
          onChange={(e) => setSelectedCareer(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            minWidth: "200px",
          }}
        >
          <option value="">All Careers</option>
          {careers.map((career, idx) => (
            <option key={idx} value={career}>
              {career}
            </option>
          ))}
        </select>
      </div>

      {filteredResources.length > 0 ? (
        <div className="resources-cards">
          {filteredResources.map((res, index) => (
            <div key={index} className="resource-card">
              <h3>{res.name}</h3>
              <p>Career Path: {res.career}</p>
              <a href={res.link} target="_blank" rel="noopener noreferrer" className="resource-link">
                View Resource
              </a>
            </div>
          ))}
        </div>
      ) : (
        <p>No resources found.</p>
      )}
    </div>
  );
};

export default Resources;
