import "./footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footerLinks">
          <Link to="/">Home</Link>
          <Link to="/quiz">Quizzes</Link>
          <Link to="/leaderboard">Leaderboard</Link>
          <Link to="/about">About</Link>
        </div>
        <div className="footerSocials">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn />
          </a>
        </div>
        <div className="footerCopyright">
          © {new Date().getFullYear()} QuizNest. All rights reserved.
        </div>
      </footer>
    </>
  );
}
