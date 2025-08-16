import './App.css';
import Navbar from './Components/navbar';
import Footer from './Components/Footer';
import Homepage from './Pages/Homepage';
import About from './Pages/About';
import Quiz from './Pages/quiz';
import Leaderboard from './Pages/Leaderboard';
import SignIn from './Pages/Signin';   
import SignUp from './Pages/Signup'; 
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/signin" element={<SignIn />} />   
        <Route path="/signup" element={<SignUp />} />   
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
