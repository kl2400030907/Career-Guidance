import React from "react";

const careerHighlights = [
  {
    id: 1,
    title: "Technology Careers",
    description: "Explore software development, AI, data science, and cloud computing opportunities.",
    icon: "💻",
  },
  {
    id: 2,
    title: "Healthcare Careers",
    description: "Join healthcare fields such as nursing, medical research, or biotechnology.",
    icon: "🩺",
  },
  {
    id: 3,
    title: "Business & Finance",
    description: "Careers in management, finance, and entrepreneurship for business-minded professionals.",
    icon: "💼",
  },
  {
    id: 4,
    title: "Creative & Arts",
    description: "Explore design, media, writing, and other creative opportunities.",
    icon: "🎨",
  },
];

const CareerHighlights = () => {
  return (
    <div className="container mx-auto my-12 px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Career Highlights
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {careerHighlights.map((highlight) => (
          <div
            key={highlight.id}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-start transition-transform hover:scale-105"
          >
            <div className="text-4xl mb-4">{highlight.icon}</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {highlight.title}
            </h3>
            <p className="text-gray-600 text-sm">{highlight.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerHighlights;
