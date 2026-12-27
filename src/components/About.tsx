import { about } from '../content';
import { noBreak } from '../noBreak';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="ueber-uns" className="section" aria-labelledby="ueber-uns-title">
      <div className="container">
        <div className={styles.intro}>
          <h2 id="ueber-uns-title" className="display section-title">
            {about.title}
          </h2>
          <p className="lead">{noBreak(about.intro)}</p>
        </div>

        <div className={styles.values}>
          {about.values.map((value) => (
            <article key={value.title} className={styles.value}>
              <h3 className={`display ${styles.valueTitle}`}>{value.title}</h3>
              <p className={styles.valueText}>{noBreak(value.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
