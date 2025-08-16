import React, { useState, useEffect } from "react";
import QuizQuestions from "./QuizQuestions"; 
import "./quizloader.css";
export default function QuizLoader({ quiz }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchQuestions = async () => {
    setLoading(true);
    setError(false);
    try {
      const categoryParam =
        quiz.topic.charAt(0).toUpperCase() + quiz.topic.slice(1); // e.g., "Java"
      const res = await fetch(
        `http://localhost:8080/api/questions/category/${categoryParam}`
      );
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await res.json();
      // shuffle and pick 10 questions
      const shuffled = data.sort(() => 0.5 - Math.random());
      setQuestions(shuffled.slice(0, 10));
    } catch (err) {
      setError(true);
      console.error("Error fetching questions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [quiz.topic]);

  if (loading) {
    return (
      <div className="quiz-loader-card">
        <h2>Loading...</h2>
        <p>Please wait while we fetch your quiz questions 🕒</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="quiz-loader-card">
        <h2>Connection Interrupted</h2>
        <p>Oops!!! The connection is interrupted. Please try again. 🙁</p>
        <button onClick={fetchQuestions}>Retry</button>
      </div>
    );
  }

  // Render the QuizQuestions component with fetched questions
  return <QuizQuestions questions={questions} quizTitle={quiz.title} />;
}
