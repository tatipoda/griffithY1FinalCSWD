import styles from "./Classes.module.css";
import WeeklySchedule from "../classes/WeeklySchedule";
import ClassCatalogue from "../classes/ClassCatalogue";
import ClassesFaq from "../classes/ClassesFaq";
import { Link } from "react-router-dom";

function Classes() {
  return (
    <main>

      {/* top banner for classes page */}
      <section className={`${styles.previewClasses} preview`}>
        <div className="container">
          <div className="previewInner">

            <h1>Classes</h1>

            <p className="description">
              Group Training Schedule
            </p>

            {/* small divider under heading */}
            <div className="dividerLine">
              <span className="diamond"></span>
            </div>

            <p className="motivation">
              Coached, structured and designed to help every member train with confidence.
            </p>

          </div>
        </div>
      </section>

      {/* schedule with morning / midday / evening tabs */}
      <WeeklySchedule />

      {/* cards with all class types */}
      <ClassCatalogue />

      {/* questions that open on click */}
      <ClassesFaq />

      {/* bottom call to action */}
      <section className={styles.classesCta}>
        <h2>Not sure which class fits you?</h2>

        <p>
          Contact our team and we will help you choose the best training option
          for your goals.
        </p>

        <Link to="/contact">Contact Us</Link>
      </section>

    </main>
  );
}

export default Classes;
