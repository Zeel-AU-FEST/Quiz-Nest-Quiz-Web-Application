import './Homepage.css';
import {
  FiPlay,
  FiArrowRight
} from "react-icons/fi";
import { Link } from 'react-router-dom';

export default function HomepageHero() {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>Welcome to QuizNest</h1>
        <p>
          Discover your potential with engaging quizzes that challenge your mind
          and expand your knowledge. Join our community of learners and compete
          with quiz enthusiasts from around the world.
        </p>
        <div className="hero-buttons">
          <Link to="/quiz">
            <button className="btn primary">
              <FiPlay /> Start Now
            </button>
          </Link>
          
          <Link to="/about">
            <button className="btn secondary">
              Learn More <FiArrowRight />
            </button>
          </Link>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-logo">
          <div className="logo-circle-large">
            <span className="logo-text-large">QuizNest</span>
            <div className="logo-bulb-large">💡</div>
          </div>
        </div>

        <div className="floating-elements">
          <div className="floating-element element-1">🧠</div>
          <div className="floating-element element-2">📚</div>
          <div className="floating-element element-3">🏆</div>
          <div className="floating-element element-4">⭐</div>
        </div>
      </div>
    </div>
  );
}
