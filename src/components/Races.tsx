import { races } from '../content';
import { noBreak } from '../noBreak';
import styles from './Races.module.css';

export default function Races() {
  return (
    <section id="rennen" className={styles.races} aria-labelledby="rennen-title">
      <div className="container">
        <h2 id="rennen-title" className="display section-title">
          {races.title}
        </h2>
        <p className={styles.text}>{noBreak(races.text)}</p>
      </div>
    </section>
  );
}
