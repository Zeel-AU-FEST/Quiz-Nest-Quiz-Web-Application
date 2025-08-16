import { RiGlobalLine } from "react-icons/ri";
import { SlEnergy } from "react-icons/sl";
import { GiAchievement } from "react-icons/gi";
import { TbCircleDotted } from "react-icons/tb";
import styles from './speciality.module.css';
export default function Speciality()
{
    return <> <h1>Our Speciality</h1>
          <div className={styles.cardcontainer}>
            <div className={styles.card}> 
              <div><RiGlobalLine  className={styles.icon} /></div>
              <div className={styles.cardName}>Global Reach</div>
              <div className={styles.content}>Connect with quiz enthusiasts from around the world</div>
            </div>
            
            <div className={styles.card}> 
              <div><SlEnergy className={styles.icon} /></div>
              <div className={styles.cardName}>Real-time Results</div>
              <div className={styles.content}>Get instant feedback and track your progress</div>
            </div>
            
            <div className={styles.card}> 
              <div><GiAchievement className={styles.icon} /></div>
              <div className={styles.cardName}>Achievements</div>
              <div className={styles.content}>Earn badges and climb the leaderboards</div>
            </div>
            
            <div className={styles.card}> 
              <div><TbCircleDotted className={styles.icon} /></div>
              <div className={styles.cardName}>Personalized</div>
              <div className={styles.content}>Tailored quiz recommendations based on your interests</div>
            </div>
          </div>
        </>
}