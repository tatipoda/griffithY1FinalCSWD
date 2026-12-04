// Gallery page
import { Link } from "react-router-dom";
import {useState} from 'react';
import FaqsComponent from "./FaqsComponent";
import { FaDumbbell } from "react-icons/fa";
import { MdFitnessCenter } from "react-icons/md";
import { MdCardMembership } from "react-icons/md";
import styles from './Faqs.module.css';

function Faqs() {
  // Track Faq selected section
const[activeSection, setActiveSection] = useState('Classes & Training');

  return (
    <main>
      {/* preview */}
         <section className={`${styles.previewFaqs} preview`}>
                <div className="container">
                  <div className="previewInner">
                    <h1>FAQS </h1>
                    <p className = "description">Can't find what you're looking for?</p>
                    <div className="dividerLine">
                      <span className="diamond"></span>
                    </div>
                    <p className="motivation"> Browse our most frequently asked questions below. 
                    If you still need help reach out through <Link to='/contact'>contact</Link></p>
                  </div>
                </div>
              </section>
        {/* FAQS buttons */}
        <section className={styles.faqs}>
            <div className="container">
                <div className={styles.faqsInner}>

            {/* Category buttons, click updates active section */}
            <div className={styles.buttonsContainer}>
                <button className={`${styles.sectionButton} ${activeSection === 'Classes & Training' ? styles.active : ''}`} onClick={() => setActiveSection('Classes & Training')}> 
                <FaDumbbell size={40}/>Classes & Training</button>
                <button className={`${styles.sectionButton} ${activeSection === 'Membership & Pricing' ? styles.active : ''}`} onClick={() => setActiveSection('Membership & Pricing')}>
                <MdCardMembership size={40}/> Membership & Pricing</button>
                <button className={`${styles.sectionButton} ${activeSection === 'Facilities & General' ? styles.active : ''}`} onClick={() => setActiveSection('Facilities & General')}> 
                <MdFitnessCenter size={40}/>Facilities & General</button>
            </div>

            <FaqsComponent activeSection ={activeSection}/>
            </div>
            </div>
        </section>
        
      
   
    </main>
  );
}

export default Faqs;