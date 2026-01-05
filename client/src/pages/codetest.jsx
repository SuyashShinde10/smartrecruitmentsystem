import React, { useState, useEffect } from "react";
import Layout from '../components/Layout/Layout';

const questions = [
  { 
    id: 1, 
    question: "What will be the output of:\n```javascript\nconsole.log(typeof typeof 1);\n```", 
    options: ["number", "string", "undefined", "NaN"], 
    correctAnswer: 1
  },
  { 
    id: 2, 
    question: "Find the error in this code:\n```javascript\nfunction sumArray(arr) {\n  let sum == 0;\n  for(let i = 0; i < arr.length; i++) {\n    sum += arr[i];\n  }\n  return sum;\n}\n```", 
    options: ["Missing semicolon", "Wrong assignment operator", "Loop condition issue", "Return statement error"], 
    correctAnswer: 1
  },
  { 
    id: 3, 
    question: "What is the output of:\n```javascript\nconst arr = [1, 2, 3];\narr[10] = 10;\nconsole.log(arr.length);\n```", 
    options: ["3", "10", "11", "undefined"], 
    correctAnswer: 2
  },
  { 
    id: 4, 
    question: "What's wrong with this React component?\n```jsx\nfunction Welcome(props) {\n  return (\n    <h1>Hello, {props.name}</h1>\n    <p>Welcome to our app!</p>\n  );\n}\n```", 
    options: ["Missing import", "Props destructuring issue", "JSX needs wrapping", "Wrong function case"], 
    correctAnswer: 2
  },
  { 
    id: 5, 
    question: "What will this code print?\n```javascript\nlet x = 1;\nlet y = x++;\nconsole.log(x, y);\n```", 
    options: ["1, 1", "2, 1", "2, 2", "1, 2"], 
    correctAnswer: 1
  },
  { 
    id: 6, 
    question: "Find the bug in this code:\n```javascript\nasync function fetchData() {\n  try {\n    const response = await fetch('api/data');\n    return response.json;\n  } catch(error) {\n    console.log(error);\n  }\n}\n```", 
    options: ["Missing error type", "Wrong response parsing", "fetch in try-catch needed", "async is unnecessary"], 
    correctAnswer: 1
  },
  { 
    id: 7, 
    question: "What's the output?\n```javascript\nconsole.log(0.1 + 0.2 === 0.3);\n```", 
    options: ["true", "false", "undefined", "NaN"], 
    correctAnswer: 1
  },
  { 
    id: 8, 
    question: "What's wrong with this useEffect?\n```javascript\nuseEffect(() => {\n  const data = fetchData();\n  setData(data);\n});\n```", 
    options: ["Missing dependency array", "fetchData should be awaited", "Both A and B", "No issues"], 
    correctAnswer: 2
  },
  { 
    id: 9, 
    question: "What will be logged?\n```javascript\nconst obj = { a: 1 };\nconst arr = [obj];\nobj.a = 2;\nconsole.log(arr[0].a);\n```", 
    options: ["1", "2", "undefined", "null"], 
    correctAnswer: 1
  },
  { 
    id: 10, 
    question: "Find the error:\n```typescript\ninterface User {\n  name: string;\n  age: number;\n}\n\nconst user: User = {\n  name: 'John',\n  age: '30'\n};\n```", 
    options: ["Should be type", "Semicolon missing", "Wrong age type", "const should be let"], 
    correctAnswer: 2
  },
  { 
    id: 11, 
    question: "What's wrong with this code?\n```javascript\nfunction multiply(a, b) {\n  return;\n  a * b;\n}\n```", 
    options: ["Missing types", "Unreachable code", "Wrong operator", "Missing return type"], 
    correctAnswer: 1
  },
  { 
    id: 12, 
    question: "What will be logged?\n```javascript\nconsole.log([1, 2, 3].map(num => num * 2));\n```", 
    options: ["[1, 2, 3]", "[2, 4, 6]", "[1, 4, 9]", "undefined"], 
    correctAnswer: 1
  },
  { 
    id: 13, 
    question: "What's the output?\n```javascript\nconsole.log(1 + '2' + 3);\n```", 
    options: ["6", "123", "15", "NaN"], 
    correctAnswer: 1
  },
  { 
    id: 14, 
    question: "Find the error:\n```javascript\nconst promise = new Promise((resolve, reject) => {\n  throw new Error('Failed');\n});\npromise.catch(error => console.log(error));\n```", 
    options: ["Missing try-catch", "No error", "Promise should be async", "Throw not allowed"], 
    correctAnswer: 0
  },
  { 
    id: 15, 
    question: "What will this code output?\n```javascript\nconst arr = [1, 2, 3, 4, 5];\nconsole.log(arr.slice(-2));\n```", 
    options: ["[4, 5]", "[1, 2, 3]", "[5]", "[1, 2, 3, 4]"], 
    correctAnswer: 0
  },
  { 
    id: 16, 
    question: "What will be logged?\n```javascript\nconsole.log('5' - 3);\nconsole.log('5' + 3);\n```", 
    options: ["2, 53", "2, 8", "NaN, 53", "Error"], 
    correctAnswer: 0
  },
  { 
    id: 17, 
    question: "What does `typeof null` return?", 
    options: ["null", "object", "undefined", "number"], 
    correctAnswer: 1
  },
  { 
    id: 18, 
    question: "What will be logged?\n```javascript\nconsole.log([1, 2, 3].pop());\nconsole.log([1, 2, 3].push(4));\n```", 
    options: ["3, [1, 2, 4]", "3, 4", "undefined, 4", "[1, 2, 3], 4"], 
    correctAnswer: 1
  },
  { 
    id: 19, 
    question: "What does `Array.isArray([])` return?", 
    options: ["true", "false", "undefined", "Error"], 
    correctAnswer: 0
  },
  { 
    id: 20, 
    question: "What does `JSON.parse('null')` return?", 
    options: ["null", "undefined", "Error", "{}"], 
    correctAnswer: 0
  }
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
