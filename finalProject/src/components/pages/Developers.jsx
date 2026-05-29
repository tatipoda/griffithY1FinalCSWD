import styles from "./Developers.module.css";
import Ivan from "../../assets/gallerry/Ivan.jpg";
import Arkadii from "../../assets/gallerry/Arkadii.jpg";
import Vlad from "../../assets/gallerry/Vlad.jpg";

const developers = [
  {
    name: "Arkadii Redozubov",
    image: Arkadii,
    role: "Frontend Developer",
    contributions: [
      "Contact page",
      "Gallery page",
      "FAQs page",
      "Homepage styling",
      "Responsive design implementation",
    ],
  },

  {
    name: "Ivan Pereverziev",
    image: Ivan,
    role: "Frontend Developer",
    contributions: [
      "Initial site structure",
      "Homepage development",
      "Classes page redesign",
      "Membership page",
      "Dark / Light mode implementation",
      "Visual asset preparation",
      "General layout improvements",
    ],
  },

  {
    name: "Vladyslav Zinets",
    image: Vlad,
    role: "Frontend Developer",
    contributions: [
      "About Us page",
      "Trainers page",
      "Global styling (index.css)",
      "Logic and style fixes",
      "Project idea development",
    ],
  },
];

function Developers() {
  return (
  <main>
  <section className={`${styles.previewDevelopers} preview`}>
    <div className="container">
      <div className="previewInner">
        <h1>Project Developers</h1>
        <p className="description">
          Meet the team behind Titan Lab
        </p>

        <div className="dividerLine">
          <span className="diamond"></span>
        </div>

      </div>
    </div>
  </section>

<section className={styles.team}>
  {developers.map((dev) => (
  <article key={dev.name} className={styles.developer}>
   <div className={styles.avatar}>
   <img src={dev.image} alt={dev.name} />
   </div>

      <div className={styles.info}>
        <h2>{dev.name}</h2>

        <span className={styles.role}>
          {dev.role}
        </span>

        <ul>
          {dev.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  ))}
</section>

</main>
  );
}

export default Developers;
