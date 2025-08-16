import './navbar.css';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbarLogo">
        <img src="src/Images/logo.png" alt="Logo" />
      </div>

      <div className="navbarLinks">
        <Link to="/">Home</Link>
        <Link to="/quiz">Quizzes</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="navbarButtons">
        <Link to="/signin">
          <button className="signin">Sign In</button>
        </Link>
        <Link to="/signup">
          <button>Sign Up</button>
        </Link>
      </div>
    </nav>
  );
}
