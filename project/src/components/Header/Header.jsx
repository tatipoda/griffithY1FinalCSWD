import { Link } from "react-router-dom";
import {useState, useEffect} from 'react';
import DropDownMenu from "./DropDownMenu";
import styles from "./Header.module.css";
import { FaArrowRight } from 'react-icons/fa';
import { FiMoon } from 'react-icons/fi';
import { BsSun } from 'react-icons/bs';
import titanLogo from "../../assets/titanLogo.png";

function Header({toggleTheme,theme}) {
    const[burgerMenuOpen, setBurgerMenuOpen] = useState(false);
    function toggleBurgerMenu(){
        setBurgerMenuOpen(!burgerMenuOpen);
    }
    function closeBurgerMenu(){
        setBurgerMenuOpen(false);
    }
    useEffect(() => {
        const handleResize = () =>{
            if(window.innerWidth > 1550){
                setBurgerMenuOpen(prev => {
                  if(prev == true) return false;
                  return prev;
                });
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const aboutUsItems = [
        {id:0, name:'About Titan Lab', link:'/about'},
        {id:1, name:'FAQS', link:'/faqs'}
    ]

  return (
    <header className={styles.header}>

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

      <nav className={styles.navPc}>
        <Link to="/">Home</Link>
        <DropDownMenu navItem = 'About us' dropDownMenuItems = {aboutUsItems} isMobile = {false}/>
        <Link to="/classes">Classes</Link>
        <Link to="/trainers">Trainers</Link>
        <Link to="/membership">Membership</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/developers">Developers</Link>
      </nav>

      <nav className={`${styles.navMobile} ${burgerMenuOpen ? styles.open : ''}`}>
        <div className={styles.drawerTop}>
            <Link to="/" className={styles.drawerBrand} onClick={closeBurgerMenu}>
                <img src={titanLogo} alt="Titan Lab" />
                <span>Titan Lab</span>
            </Link>
            <button className={styles.drawerClose} onClick={closeBurgerMenu}>×</button>
        </div>

        <Link to="/membership" className={styles.drawerCta} onClick={closeBurgerMenu}>
            Join Now
        </Link>

        <ul className={styles.drawerList}>
            <li><Link to="/" onClick={closeBurgerMenu}>Home</Link></li>
            <li>
                <DropDownMenu navItem='About us' dropDownMenuItems={aboutUsItems} isMobile={true} onItemClick={closeBurgerMenu}/>
            </li>
            <li><Link to="/classes" onClick={closeBurgerMenu}>Classes</Link></li>
            <li><Link to="/trainers" onClick={closeBurgerMenu}>Trainers</Link></li>
            <li><Link to="/membership" onClick={closeBurgerMenu}>Membership</Link></li>
            <li><Link to="/gallery" onClick={closeBurgerMenu}>Gallery</Link></li>
            <li><Link to="/contact" onClick={closeBurgerMenu}>Contact</Link></li>
            <li><Link to="/developers" onClick={closeBurgerMenu}>Developers</Link></li>
        </ul>
      </nav>

<div className={styles.headerActions}>

    <div className={styles.themeSwitchContainerPc}>
    <label className={styles.themeSwitch}>
        <input type="checkbox" className={styles.themeToggle} onChange={toggleTheme}></input>
        <span className={styles.slider}></span>
    </label>
    <span className={styles.switchName}>
      {theme === "dark" ?<BsSun size={20}/> : <FiMoon size={20}/>}
      {theme === "dark" ? "Light mode" : "Dark mode"}</span>
    </div>

      <div className={styles.themeSwitchContainerMobile}>
      {theme === "dark" ?<BsSun size={22}/> : <FiMoon size={22}/>}
    <label className={styles.themeSwitch}>
        <input type="checkbox" className={styles.themeToggle} onChange={toggleTheme}></input>

        <span className={styles.slider}></span>
    </label>

    </div>

  <Link to="/membership" className={styles.joinButton}>
    Join Now
    <FaArrowRight className={styles.submitIcon} size={25}></FaArrowRight>
  </Link>

  <button className={`${styles.burgerButton} ${burgerMenuOpen ? styles.open : ''}`} onClick = {toggleBurgerMenu}>
    <span className={styles.line1}></span>
    <span className={styles.line2}></span>
    <span className={styles.line3}></span>
  </button>

</div>
    </header>
  );
}

export default Header;
