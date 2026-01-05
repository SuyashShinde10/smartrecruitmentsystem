import React, { useState, useEffect } from "react";
import Layout from '../components/Layout/Layout';

const questions = [
  { id: 1, question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correctAnswer: 1, difficulty: 'easy' },
  { id: 2, question: "Which protocol is used for secure web browsing?", options: ["HTTP", "HTTPS", "FTP", "SMTP"], correctAnswer: 1, difficulty: 'easy' },
  { id: 3, question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Transfer Markup Language", "High Tech Machine Learning"], correctAnswer: 0, difficulty: 'easy' },
  { id: 4, question: "Which of these is not a programming paradigm?", options: ["Object-Oriented", "Functional", "Procedural", "Systematic"], correctAnswer: 3, difficulty: 'easy' },
  { id: 5, question: "What is the purpose of CSS?", options: ["Styling", "Programming", "Database Management", "Network Security"], correctAnswer: 0, difficulty: 'easy' },
  { id: 6, question: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Logic", "System Query Level"], correctAnswer: 0, difficulty: 'easy' },
  { id: 7, question: "Which data structure uses LIFO principle?", options: ["Queue", "Stack", "Array", "Tree"], correctAnswer: 1, difficulty: 'easy' },
  { id: 8, question: "What is the default port for HTTP?", options: ["80", "443", "8080", "3000"], correctAnswer: 0, difficulty: 'easy' },
  { id: 9, question: "Which of these is not a valid HTTP method?", options: ["GET", "POST", "DELETE", "FETCH"], correctAnswer: 3, difficulty: 'easy' },
  { id: 10, question: "What is the purpose of DNS?", options: ["Domain Name Resolution", "Data Network Security", "Dynamic Network System", "Digital Naming Service"], correctAnswer: 0, difficulty: 'easy' },
  { id: 11, question: "Which language is used for styling web pages?", options: ["HTML", "JavaScript", "CSS", "Python"], correctAnswer: 2, difficulty: 'easy' },
  { id: 12, question: "What is an API?", options: ["Application Programming Interface", "Advanced Programming Input", "Application Process Interface", "Advanced Protocol Interface"], correctAnswer: 0, difficulty: 'easy' },
  { id: 13, question: "Which is not a JavaScript data type?", options: ["String", "Boolean", "Integer", "Symbol"], correctAnswer: 2, difficulty: 'easy' },
  { id: 14, question: "What is the purpose of Git?", options: ["Version Control", "Web Browsing", "Data Analysis", "Web Hosting"], correctAnswer: 0, difficulty: 'easy' },
  { id: 15, question: "Which file extension is used for Python files?", options: [".py", ".pt", ".pyth", ".python"], correctAnswer: 0, difficulty: 'easy' },
  { id: 16, question: "What does CPU stand for?", options: ["Central Processing Unit", "Central Program Utility", "Computer Personal Unit", "Control Processing Unit"], correctAnswer: 0, difficulty: 'easy' },
  { id: 17, question: "Which of these is a Linux distribution?", options: ["Windows", "macOS", "Ubuntu", "iOS"], correctAnswer: 2, difficulty: 'easy' },
  { id: 18, question: "What is RAM?", options: ["Random Access Memory", "Read Access Memory", "Real Application Memory", "Runtime Access Memory"], correctAnswer: 0, difficulty: 'easy' },
  { id: 19, question: "Which protocol is used for sending emails?", options: ["HTTP", "FTP", "SMTP", "SSH"], correctAnswer: 2, difficulty: 'easy' },
  { id: 20, question: "What does LAN stand for?", options: ["Local Area Network", "Large Area Network", "Long Access Network", "Local Access Node"], correctAnswer: 0, difficulty: 'easy' }
];
const AptitudeTest = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState(Array(questions.length).fill(null));

  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes

  useEffect(() => {
    if (timeLeft === 0) {
      setShowResults(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);


  useEffect(() => {
    if (showResults) {
      const calculatedScore = selectedAnswers.reduce((acc, ans, i) => {
        return ans === questions[i].correctAnswer ? acc + 1 : acc;
      }, 0);
      setScore(calculatedScore);
    }
  }, [showResults]);
  
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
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

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
      setSelectedOption(null);
    }
  };

  const handleExit = () => {
    if (window.confirm("Are you sure you want to exit the test?")) {
      setShowResults(true);
    }
  };
  const handleOptionClick = (index) => {
    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[currentQuestionIndex] = index;
    setSelectedAnswers(updatedAnswers);
  };
  

  return (
    <Layout>
      <div className="test-container">
        <div className="timer-box">
          ⏳ <span>{formatTime(timeLeft)}</span>
        </div>

        <div className="progress-bar">
        <span>
  Overall Progress: {((selectedAnswers.filter(ans => ans !== null).length / questions.length) * 100).toFixed(0)}%
</span>
<div className="progress">
  <div
    className="progress-fill"
    style={{ width: `${(selectedAnswers.filter(ans => ans !== null).length / questions.length) * 100}%` }}
  ></div>
</div>

        </div>

        <div className="question-navigator">
  {questions.map((q, index) => (
    <button
      key={q.id}
      className={`nav-btn 
        ${currentQuestionIndex === index ? "active" : ""} 
        ${selectedAnswers[index] !== null ? "answered" : ""}`}
      onClick={() => setCurrentQuestionIndex(index)}
    >
      {index + 1}
    </button>
  ))}
</div>


        {!showResults ? (
          <>
            <h2>{questions[currentQuestionIndex].question}</h2>
            <div className="options-container">
            {questions[currentQuestionIndex].options.map((option, index) => (
  <button
    key={index}
    className={`option ${selectedAnswers[currentQuestionIndex] === index ? "selected" : ""}`}
    onClick={() => handleOptionClick(index)}
  >
    {option}
  </button>
))}

            </div>

            <div className="bottom-buttons">
              <button onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0}>
                Previous
              </button>
              <button onClick={handleExit}>Exit</button>
              <button onClick={handleNextQuestion}>Next</button>
            </div>
          </>
        ) : (
          <h2>Your score: {score} / {questions.length}</h2>
        )}
      </div>

      <style jsx>{`
        .test-container {
          max-width: 600px;
          margin: 20px auto;
          padding: 20px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
          text-align: center;
        }
        .timer-box {
          background: #ffe066;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 1.2rem;
          margin-bottom: 20px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .progress-bar {
          margin: 10px 0;
          text-align: left;
        }
        .progress {
          background: #eee;
          height: 8px;
          border-radius: 5px;
          overflow: hidden;
        }
        .progress-fill {
          background: #4caf50;
          height: 100%;
        }
        .question-navigator {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 20px;
        }
        .nav-btn {
          background: #ddd;
          border: none;
          padding: 6px 10px;
          border-radius: 4px;
          cursor: pointer;
        }
        .nav-btn.active {
          background: #4caf50;
          color: white;
        }
        .options-container {
          margin: 20px 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .option {
          padding: 10px;
          background: #f1f1f1;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
        .option.selected {
          background: #a0d8a4;
        }
        .bottom-buttons button {
          margin: 10px;
          padding: 10px 15px;
          border: none;
          border-radius: 5px;
          background: #4caf50;
          color: white;
          cursor: pointer;
        }
        .bottom-buttons button:disabled {
          background: #ccc;
          cursor: not-allowed;
        }
        .nav-btn.answered {
          background: #4caf50;
          color: white;
          font-weight: bold;
        }
        
      `}</style>
    </Layout>
  );
};

export default AptitudeTest;
