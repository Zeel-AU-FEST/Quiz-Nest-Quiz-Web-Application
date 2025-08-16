import React, { useState, useEffect } from "react";
import "./QuizQuestions.css";

export default function QuizQuestions({ questions, quizTitle }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(45);
  const [showScore, setShowScore] = useState(false);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (!questions.length || showScore) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNext(); 
          return 45;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, questions, showScore]);

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }

    setSelectedOption(null);
    setTimeLeft(45);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowScore(true);
    }
  };

  const handleRetake = () => {
    // Reset everything for a new attempt
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setTimeLeft(45);
    setShowScore(false);
  };

  if (!questions.length) return <div>Loading quiz...</div>;

  if (showScore) {
    return (
      <div className="quiz-score">
        <h2>{quizTitle} Quiz Completed!</h2>
        <p>
          Your score: {score} / {questions.length}
        </p>
        <button onClick={handleRetake}>Retake Quiz</button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h3>
          Question {currentIndex + 1} of {questions.length}
        </h3>
        <p>Time left: {timeLeft}s</p>
      </div>

      <div className="quiz-question">
        <h4>{currentQuestion.questionText}</h4>
        <ul>
          {currentQuestion.options.map((opt, index) => (
            <li
              key={index}
              className={`quiz-option ${
                selectedOption === opt.optionText ? "selected" : ""
              }`}
              onClick={() => handleOptionSelect(opt.optionText)}
            >
              {opt.optionText}
            </li>
          ))}
        </ul>
      </div>

      <button
        className="next-btn"
        onClick={handleNext}
        disabled={!selectedOption}
      >
        Next
      </button>
    </div>
  );
}
