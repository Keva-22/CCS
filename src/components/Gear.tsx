import { gear } from '../content';
import { noBreak } from '../noBreak';
import PlaceholderImage from './PlaceholderImage';
import styles from './Gear.module.css';

export default function Gear() {
  const { bike, jersey } = gear;

  return (
    <section id="bikes-trikots" className={`section ${styles.gear}`} aria-labelledby="bikes-trikots-title">
      <div className="container">
        <h2 id="bikes-trikots-title" className="display section-title">
          {gear.title}
        </h2>
        <p className={`lead ${styles.lead}`}>{noBreak(gear.intro)}</p>

        <article className={styles.bike}>
          <PlaceholderImage src={bike.image.src} alt={bike.image.alt} className={styles.bikeImage} />
          <div className={styles.text}>
            <h3 className="subtitle">{bike.title}</h3>
            <p>{noBreak(bike.text)}</p>
          </div>
        </article>

        <article className={styles.jersey}>
          <div className={styles.text}>
            <h3 className="subtitle">{jersey.title}</h3>
            <p>{noBreak(jersey.text)}</p>
          </div>
          <PlaceholderImage src={jersey.image.src} alt={jersey.image.alt} className={styles.jerseyImage} />
        </article>
      </div>
    </section>
  );
}
