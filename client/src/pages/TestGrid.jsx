import React from "react";
import { FaBrain, FaCode, FaLaptopCode } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const tests = [
  {
    name: "Aptitude Test",
    icon: <FaBrain className="text-purple-600 text-2xl" />,
    description: "Practice logical reasoning, numerical ability, and verbal skills",
    questions: 20,
    time: "30 minutes",
    path: "/Aptitest"
  },
  {
    name: "Technical Knowledge",
    icon: <FaLaptopCode className="text-blue-600 text-2xl" />,
    description: "Computer science fundamentals, programming concepts",
    questions: 20,
    time: "30 minutes",
    path: "/techtest"
  },
  {
    name: "Coding Problems",
    icon: <FaCode className="text-green-600 text-2xl" />,
    description: "Solve algorithm and data structure problems",
    questions: 20,
    time: "30 minutes",
    path: "/codetest"
  },
];

export default function TestGrid() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tests.map((test, index) => (
          <div key={index} className="test-card">
            <div className="flex items-center gap-3 mb-2">
              {test.icon}
              <h3 className="test-title">{test.name}</h3>
            </div>
            <p className="test-description">{test.description}</p>
            <p className="test-info">Total questions: {test.questions}</p>
            <p className="test-info mb-3">Estimated time: {test.time}</p>

            

            <div className="flex justify-between mt-auto space-x-3">
             
              <button className="start-btn" onClick={() => navigate(test.path)}>Quick Start</button>
            </div>
          </div>
        ))}
      </div>

      {/* CSS Styles */}
      <style jsx>{`
        .test-card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
          border: 1px solid #e5e7eb;
          transition: transform 0.2s ease-in-out, box-shadow 0.3s ease-in-out;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .test-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }

        .test-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1f2937;
        }

        .test-description {
          color: #6b7280;
          font-size: 0.95rem;
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .test-info {
          color: #374151;
          font-weight: 500;
        }

        .tag {
          background: #f3f4f6;
          color: #374151;
          font-size: 0.85rem;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: 20px;
          text-transform: uppercase;
        }

        .config-btn {
          border: 2px solid #9ca3af;
          border-radius: 8px;
          padding: 10px 16px;
          font-weight: 600;
          width: 100%;
          transition: all 0.3s ease-in-out;
        }

        .config-btn:hover {
          background: #e5e7eb;
        }

        .start-btn {
          background: #2563eb;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.3s ease-in-out;
          border: 2px solid transparent;
          width: 100%;
        }

        .start-btn:hover {
          background: #1e40af;
          transform: scale(1.05);
          border-color: #1e40af;
        }
      `}</style>
    </div>
  );
}
