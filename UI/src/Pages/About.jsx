import "./About.css"
import Mission from '../Components/mission'
import AboutValues from '../Components/AboutValues'
import Speciality from '../Components/Speciality'
export default function About() {
  return (<>
    <div className="container">
      <div className="imagecontainer">
        <img src="src/Images/Transition1.png" alt="Transition 1" />
        <img src="src/Images/Transition1.png" alt="Transition 2" />
        <img src="src/Images/Transition2.png" alt="Transition 3" />
        <img src="src/Images/Transition2.png" alt="Transition 4" />
      </div>
      <div className="contentcontainer">
        <h1>About QuizNest</h1>
        <p>
          QuizNest is a dynamic platform designed to make learning fun,
          interactive, and rewarding. Whether you're sharpening your skills,
          exploring new topics, or challenging friends, QuizNest empowers
          learners of all ages through engaging quizzes, real-time competition,
          and progress tracking. We believe knowledge should be accessible and
          exciting — join us and turn curiosity into confidence, one quiz at a
          time.
        </p>
      </div>
        </div>
         <Mission/>
         <AboutValues/>
        <Speciality/>
    </>
  );
}
