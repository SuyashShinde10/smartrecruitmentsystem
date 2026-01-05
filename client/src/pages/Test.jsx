import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";
import TestGrid from "./TestGrid";

const tools = [
  {
    name: "HackerRank",
    description: "Practice coding challenges, algorithms, and data structures",
    tag: "Coding",
    link: "https://www.hackerrank.com/",
  },
  {
    name: "LeetCode",
    description: "Prepare for technical interviews with coding challenges and contests",
    tag: "Algorithms",
    link: "https://leetcode.com/",
  },
  {
    name: "Codewars",
    description: "Improve your skills by training with others on code challenges",
    tag: "Community",
    link: "https://www.codewars.com/",
  },
  {
    name: "TestGorilla",
    description: "Take aptitude and technical assessment tests",
    tag: "Aptitude",
    link: "https://www.testgorilla.com/",
  },
  {
    name: "InterviewBit",
    description: "Interview preparation with company-specific questions and challenges",
    tag: "Interview Prep",
    link: "https://www.interviewbit.com/",
  },
];

const questions = [
  { id: 1, question: "What is 2 + 2?", options: ["3", "4", "5", "6"], correctAnswer: 1 },
  { id: 2, question: "Which planet is known as the Red Planet?", options: ["Earth", "Venus", "Mars", "Jupiter"], correctAnswer: 2 },
  { id: 3, question: "What is the capital of France?", options: ["London", "Berlin", "Madrid", "Paris"], correctAnswer: 3 },
];

const QuizAndTools = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (timeLeft <= 0 || showResults) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showResults]);

  useEffect(() => {
    setTimeLeft(60);
  }, [currentQuestionIndex]);

  useEffect(() => {
    if (timeLeft <= 0 && !showResults) handleNextQuestion();
  }, [timeLeft]);

  const handleOptionSelect = (index) => {
    setSelectedOption(index);
  };

  const handleNextQuestion = () => {
    if (selectedOption === questions[currentQuestionIndex].correctAnswer) {
      setScore((prev) => prev + 1);
    }
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setShowResults(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowResults(false);
    setTimeLeft(60);
  };

  return (
    <Layout title="Tests - Smart Campus Recruitment System">
      <div className="test-banner">
        <h1>Assess Your Skills</h1>
        <p>Take tests to evaluate and improve your knowledge</p>
      </div>

      <div className="container mx-auto px-6 py-10">
        {/* More Tools Section */}
        
        <h2 className="practice-heading">More Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => (
            <div key={index} className="tool-card">
              <div className="tool-header">
                <h3 className="tool-title">{tool.name}</h3>
                <span className="tool-tag">{tool.tag}</span>
              </div>
              <p className="tool-description">{tool.description}</p>
              <a
                href={tool.link}
                className="tool-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit <span>↗</span>
              </a>
            </div>
          ))}
        </div>

        {/* Quiz Section */}
        <h2 className="practice-heading">Practice Test</h2>
        <TestGrid />
      </div>

      <style jsx>{`
        .test-banner {
          text-align: center;
    padding: 100px 20px;  /* Adjusted padding */
    color: white;
    background: linear-gradient(to right, rgb(18, 59, 148), #1e3a8a); /* Gradient Background */
    border-radius: 8px; /* Increased border-radius */
    margin: 20px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .tool-card {
          background: white;
          padding: 1.5rem;
          border-radius: 12px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.08);
          border: 1px solid #e5e7eb;
          transition: transform 0.2s ease-in-out, box-shadow 0.3s ease-in-out;
        }

        .tool-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }

        .tool-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .tool-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1f2937;
        }

        .tool-tag {
          background: #eef2ff;
          color: #4f46e5;
          font-size: 0.75rem;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: 20px;
          text-transform: uppercase;
        }

        .tool-description {
          color: #6b7280;
          font-size: 0.95rem;
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .tool-button {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #2563eb;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          padding: 10px 16px;
          border-radius: 8px;
          text-decoration: none;
          transition: all 0.3s ease-in-out;
          border: 2px solid transparent;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .tool-button:hover {
          background: #1e40af;
          transform: scale(1.05);
          border-color: #1e40af;
        }

        .tool-button span {
          margin-left: 5px;
          font-size: 1.1rem;
          display: inline-flex;
          align-items: center;
        }
           .practice-heading {
    font-size: 2rem; /* Equivalent to text-3xl */
    font-weight: 700; /* Equivalent to font-bold */
    margin-bottom: 1rem; /* Equivalent to mb-4 */
    color: #1f2937; /* Dark gray for good readability */
    text-align: center;
    position: relative;
    display: inline-block;
    padding-bottom: 10px;
  }

  .practice-heading::after {
    content: "";
    width: 60px;
    height: 4px;
    
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 2px;
  }
      `}</style>
    </Layout>
  );
};

export default QuizAndTools;
