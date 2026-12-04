import { Link } from "react-router-dom";
import styles from "./Footer.module.css";
import facebookBlack from '../../assets/icons/facebookBlack.png';
import fecebookWhite from '../../assets/icons/facebookWhite.png';
import instagramBlack from '../../assets/icons/instagramBlack.png';
import instagramWhite from '../../assets/icons/instagramWhite.png';
import tikTokBlack from '../../assets/icons/tikTokBlack.png';
import tikTokWhite from '../../assets/icons/tikTokWhite.png';
import titanLogo from '../../assets/titanLogo.png';

function Footer({theme}) {
  return (
    <footer className={styles.footer}>
      <div className={styles.dividerContainer}>
        <div className={styles.line}></div>
        <div className={styles.logoWrap}>
          <img src={titanLogo} alt="Titan Lab Logo" />
        </div>
      </div>
      
        <div className={styles.footerDetail}>
      <div className={styles.gymName}>
            <Link to="/" className={styles.logo}>
          <img src={titanLogo} alt="Titan Lab Logo" />
          <div className={styles.logoText}>
          <div className={styles.logoName}>
          <h2 className={styles.logoFirstWord}>Titan</h2>
          <h2 className={styles.logoSecondWord}>Lab</h2>
          </div>
          <p className={styles.logoMotivation}>Stronger every day</p>
          </div>
          </Link>
        <p>Modern fitness club for strength, health and discipline.</p>
      </div>

      <div className={styles.footerColumns}>
      <div>
        <h3>Quick Links</h3>
        <Link to="/">Home</Link>
        <Link to="/classes">Classes</Link>
         <Link to="/gallery">Gallery</Link>
        <Link to="/trainers">Trainers</Link>
           <Link to="/about">About Us</Link>
      </div>

      <div>
        <h3>Support</h3>
        <Link to="/membership">Membership</Link>
        <Link to="/contact">Contact</Link>
         <Link to="/faqs">FAQS</Link>
        <Link to="/developers">Developers</Link>
      </div>

      <div>
        <h3>Contact</h3>
        <div className={styles.location}>
        <p>Titan Lab Gym Unit 7B</p>
        <p>Northwest Business Park</p>
        <p>Ballycoolin, Dublin 15, Ireland</p>
        </div>
        <div className={styles.email}>
          <p>titanlab675@gmail.com</p>
        </div>
        <div className={styles.phone}>
          <p>+353 (85) 807 6628</p>
        </div>
        
      </div>
      </div>
      </div>
      <div className={styles.copyRight}>
        <p>© 2026 Titan Lab. All rights reserved.</p>
        <div className={styles.icons}>
            <a href="https://www.facebook.com/"><img src={theme === 'dark'? fecebookWhite: facebookBlack} className={styles.socialLogo}/></a>
            <a href="https://www.instagram.com/"><img src={theme === 'dark'? instagramWhite: instagramBlack} className={styles.socialLogo}/></a>
            <a href="https://www.tiktok.com/"><img src={theme === 'dark'? tikTokWhite: tikTokBlack} className={styles.socialLogo}/></a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
