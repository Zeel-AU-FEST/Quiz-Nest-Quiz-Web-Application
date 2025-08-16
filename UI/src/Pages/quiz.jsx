import React, { useState } from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import styles from "./quiz.module.css";
import QuizLoader from "../Components/quizloader"; 

const quizData = [
  {
    topic: "java",
    title: "Java",
    description: "Test your knowledge of OOP, collections, and more.",
    img: "src/Images/Java.png",
  },
  {
    topic: "python",
    title: "Python",
    description: "Challenge your logic with Python syntax and libraries.",
    img: "src/Images/python.png",
  },
  {
    topic: "os",
    title: "Operating System",
    description: "Explore threads, memory, processes, and CPU scheduling.",
    img: "src/Images/os.png",
  },
  {
    topic: "ml",
    title: "Machine Learning",
    description: "Test your basics of supervised, unsupervised learning, and more.",
    img: "src/Images/ml.jpg",
  },
];

export default function Quiz() {
  const [topic, setTopic] = useState("");
  const [selectedQuiz, setSelectedQuiz] = useState(null); 

  const handleChange = (event) => {
    setTopic(event.target.value);
  };

  const handleStartQuiz = (quiz) => {
    setSelectedQuiz(quiz); 
  };

  const filteredQuizzes = topic
    ? quizData.filter((quiz) => quiz.topic === topic)
    : quizData;

  
  if (selectedQuiz) {
    return <QuizLoader quiz={selectedQuiz} />;
  }

  return (
    <>
      <div className={styles.title}>
        <h1>Explore Quizzes</h1>
        <p>Challenge yourself with our diverse collection of quizzes</p>
      </div>

      <div className={styles.selectBoxWrapper}>
        <Box sx={{ minWidth: 350 }}>
          <FormControl fullWidth>
            <InputLabel id="topic-select-label">Topic</InputLabel>
            <Select
              labelId="topic-select-label"
              id="topic-select"
              value={topic}
              label="Topic"
              onChange={handleChange}
            >
              <MenuItem value="">All Topics</MenuItem>
              <MenuItem value="java">Java</MenuItem>
              <MenuItem value="python">Python</MenuItem>
              <MenuItem value="os">Operating System</MenuItem>
              <MenuItem value="ml">Machine Learning</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </div>

      <div className={styles.cardGrid}>
        {filteredQuizzes.map((quiz, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.cardImageWrapper}>
              <img
                src={quiz.img}
                alt={quiz.title}
                className={styles.cardImage}
              />
            </div>
            <div className={styles.cardContentWrapper}>
              <h3>{quiz.title}</h3>
              <p>{quiz.description}</p>
              <button
                className={styles.cardBtn}
                onClick={() => handleStartQuiz(quiz)} 
              >
                Start Quiz
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
