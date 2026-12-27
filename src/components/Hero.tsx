import { hero, team } from '../content';
import PlaceholderImage from './PlaceholderImage';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="start" className={styles.hero} aria-labelledby="hero-title">
      <PlaceholderImage src={hero.background.src} alt={hero.background.alt} className={styles.bg} priority />

      <div className={`container ${styles.content}`}>
        <h1 id="hero-title" className={`display ${styles.title}`}>
          {team.name}
        </h1>
        <p className={styles.motto}>{team.motto}</p>
      </div>
    </section>
  );
}
