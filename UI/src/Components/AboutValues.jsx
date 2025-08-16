import styles from './Values.module.css';
import { LuLightbulb } from "react-icons/lu";
import { RiUserCommunityLine } from "react-icons/ri";
import { CiHeart } from "react-icons/ci";
import { MdOutlineShield } from "react-icons/md";

export default function AboutValues() {
  return (
    <>
      <h1>Our Values</h1>
      <div className={styles.cardcontainer}>
        <div className={styles.card}> 
          <div><LuLightbulb className={styles.icon} /></div>
          <div className={styles.cardName}>Innovation</div>
          <div className={styles.content}>We constantly evolve our platform with cutting-edge features and engaging quiz formats.</div>
        </div>
        
        <div className={styles.card}> 
          <div><RiUserCommunityLine className={styles.icon} /></div>
          <div className={styles.cardName}>Community</div>
          <div className={styles.content}>Building a global community of learners who support and challenge each other.</div>
        </div>
        
        <div className={styles.card}> 
          <div><CiHeart className={styles.icon} /></div>
          <div className={styles.cardName}>Passion</div>
          <div className={styles.content}>We are passionate about making learning fun, accessible, and rewarding for everyone.</div>
        </div>
        
        <div className={styles.card}> 
          <div><MdOutlineShield className={styles.icon} /></div>
          <div className={styles.cardName}>Trust</div>
          <div className={styles.content}>Providing a safe, fair, and transparent environment for all our users.</div>
        </div>
      </div>
    </>
  );
}
