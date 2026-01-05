import React, { useState, useEffect } from "react";
import Layout from '../components/Layout/Layout';

const questions = [
  { id: 1, question: "If a train travels 360 kilometers in 4 hours, what is its speed in kilometers per hour?", options: ["80 km/h", "90 km/h", "85 km/h", "95 km/h"], correctAnswer: 0, difficulty: 'easy' },
  { id: 2, question: "What is 15% of 200?", options: ["25", "30", "35", "40"], correctAnswer: 1, difficulty: 'easy' },
  { id: 3, question: "If 8 workers can complete a job in 6 days, how many workers are needed to complete it in 2 days?", options: ["24", "16", "20", "28"], correctAnswer: 0, difficulty: 'easy' },
  { id: 4, question: "A shopkeeper gives 10% discount and still makes 20% profit. What was the original markup percentage?", options: ["30%", "33.33%", "35%", "40%"], correctAnswer: 1, difficulty: 'easy' },
  { id: 5, question: "What is the least number which when divided by 12, 15, 20 and 54 leaves remainder 8 in each case?", options: ["548", "538", "528", "518"], correctAnswer: 0, difficulty: 'easy' },
  { id: 6, question: "In how many ways can the letters of the word 'LEADER' be arranged?", options: ["360", "720", "180", "72"], correctAnswer: 2, difficulty: 'easy' },
  { id: 7, question: "The average of first 50 natural numbers is:", options: ["25.5", "25", "27.5", "26"], correctAnswer: 0, difficulty: 'easy' },
  { id: 8, question: "A car travels 20 km in 30 minutes. What is its speed in km/hr?", options: ["30", "40", "45", "50"], correctAnswer: 1, difficulty: 'easy' },
  { id: 9, question: "Which number will complete the series: 2, 6, 12, 20, 30, __?", options: ["42", "40", "38", "36"], correctAnswer: 0, difficulty: 'easy' },
  { id: 10, question: "Find the odd one out: 16, 25, 36, 72, 49, 64, 81", options: ["25", "72", "49", "81"], correctAnswer: 1, difficulty: 'easy' },
  { id: 11, question: "If a clock shows 3:45, what is the angle between the hour and minute hands?", options: ["172.5°", "167.5°", "157.5°", "162.5°"], correctAnswer: 2, difficulty: 'easy' },
  { id: 12, question: "A sum of money doubles itself in 8 years at simple interest. What is the rate of interest?", options: ["12.5%", "11.5%", "10%", "15%"], correctAnswer: 0, difficulty: 'easy' },
  { id: 13, question: "What is the probability of getting a sum of 9 from two throws of a dice?", options: ["1/6", "1/9", "1/12", "1/8"], correctAnswer: 2, difficulty: 'easy' },
  { id: 14, question: "If 75% of a number is 150, what is the number?", options: ["200", "225", "175", "250"], correctAnswer: 0, difficulty: 'easy' },
  { id: 15, question: "Complete the series: 2, 6, 18, 54, __", options: ["108", "162", "216", "270"], correctAnswer: 1, difficulty: 'easy' },
  { id: 16, question: "What is the compound interest on Rs. 1000 at 10% per annum for 2 years?", options: ["210", "220", "221", "231"], correctAnswer: 2, difficulty: 'easy' },
  { id: 17, question: "If A:B = 2:3 and B:C = 4:5, then A:C = ?", options: ["8:15", "10:15", "6:15", "12:15"], correctAnswer: 0, difficulty: 'easy' },
  { id: 18, question: "Three numbers are in the ratio 2:3:4 and their sum is 180. Find the largest number.", options: ["80", "72", "60", "90"], correctAnswer: 0, difficulty: 'easy' },
  { id: 19, question: "A train 100 meters long passes a pole in 5 seconds. What is its speed in km/hr?", options: ["72", "70", "75", "80"], correctAnswer: 0, difficulty: 'easy' },
  { id: 20, question: "What is the value of √(256 ÷ 16) × 4?", options: ["16", "8", "12", "20"], correctAnswer: 0, difficulty: 'easy' },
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
