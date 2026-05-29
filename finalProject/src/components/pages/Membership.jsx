import { Link } from 'react-router-dom';
import styles from './Membership.module.css';

function Membership() {
  return (
    <main>

    <section className={`${styles.previewContact} preview`}>
              <div className="container">
                <div className="previewInner">
                  <h1>Membership</h1>
                  <p className="description">Choose the plan that matches your goals and lifestyle.</p>
                  <div className="dividerLine">
                    <span className="diamond"></span>
                  </div>
                  <p className="motivation"> All memberships are confirmed in person or by phone. One-day training passes are also available. Please contact our team for details.</p>
                </div>
              </div>
            </section>

  
      <section className={styles.pricingGrid}>
        <article className={styles.pricingCard}>

          <h2>Basic</h2>
          <p className={styles.price}>€25 / month</p>
          <ul>
            <li>Gym access</li>
            <li>Locker room access</li>
            <li>Basic support</li>
          </ul>
         <Link to="/contact" className={styles.planButton}>Choose Plan</Link>
        </article>

        <article className={styles.pricingCard}>
          <h2>Standard</h2>
          <p className={styles.price}>€45 / month</p>
          <ul>
            <li>Everything in Basic</li>
            <li>Group classes</li>
            <li>Training plan</li>
          </ul>
         <Link to="/contact" className={styles.planButton}>Choose Plan</Link>
        </article>

        <article className={`${styles.pricingCard} ${styles.featured}`}>
          <h2>Premium</h2>
          <p className={styles.price}>€70 / month</p>
          <ul>
            <li>Everything in Standard</li>
            <li>Nutrition advice</li>
            <li>Bring a friend once per month</li>
          </ul>
         <Link to="/contact" className={styles.planButton}>Choose Plan</Link>
        </article>
      </section>
    </main>
  );
}

export default Membership;