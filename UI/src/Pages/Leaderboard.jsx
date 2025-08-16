import React from "react";
import styles from "./leaderboard.module.css";

const sampleData = [
  { name: "Zeel", score: 95 },
  { name: "Dwij", score: 90 },
  { name: "Jeny", score: 85 },
  { name: "Kimi", score: 82 },
  { name: "Vidhi", score: 78 },
];

export default function Leaderboard() {
  const sortedData = [...sampleData].sort((a, b) => b.score - a.score);

  return (
    <div className={styles.leaderboardWrapper}>
      <h1 className={styles.title}>Leaderboard</h1>
      <p className={styles.subtitle}>Top performers in quizzes</p>
      <div className={styles.leaderboardCard}>
        {sortedData.map((user, index) => (
          <div
            key={index}
            className={`${styles.entry} ${
              index === 0 ? styles.gold :
              index === 1 ? styles.silver :
              index === 2 ? styles.bronze : ""
            }`}
          >
            <span className={styles.rank}>#{index + 1}</span>
            <span className={styles.name}>{user.name}</span>
            <span className={styles.score}>{user.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
