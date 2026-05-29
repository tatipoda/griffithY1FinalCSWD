import styles from "./Classes.module.css";
import WeeklySchedule from "../classes/WeeklySchedule";
import ClassCatalogue from "../classes/ClassCatalogue";
import ClassesFaq from "../classes/ClassesFaq";

function Classes() {
  return (
  <main>
<section className={`${styles.previewClasses} preview`}>
    <div className="container">
      <div className="previewInner">
        <h1>Classes</h1>

        <p className="description">
          Group Training Schedule
        </p>

        <div className="dividerLine">
          <span className="diamond"></span>
        </div>

        <p className="motivation">
          Coached, structured and designed to help every member train with confidence.
        </p>
      </div>
    </div>
  </section>



      <WeeklySchedule />

      <ClassCatalogue />

      <ClassesFaq />

      <section className={styles.classesCta}>
        <h2>Not sure which class fits you?</h2>

        <p>
          Contact our team and we will help you choose the best training option
          for your goals.
        </p>

        <a href="/contact">Contact Us</a>
      </section>
    </main>
  );
}

export default Classes;
