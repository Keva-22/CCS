import { links, partner } from '../content';
import { noBreak } from '../noBreak';
import PlaceholderImage from './PlaceholderImage';
import styles from './Partner.module.css';

// Solange die URL noch ein Platzhalter ist, bekommt der Link kein Ziel.
const martinoUrl = links.martino.startsWith('http') ? links.martino : undefined;

export default function Partner() {
  return (
    <section id="partner" className="section" aria-labelledby="partner-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.head}>
          <h2 id="partner-title" className="display section-title">
            {partner.title}
          </h2>
          <h3 className={`subtitle ${styles.name}`}>{partner.name}</h3>
        </div>

        <div className={styles.body}>
          <p className={styles.text}>{noBreak(partner.text)}</p>
          <a
            className={`button ${styles.link}`}
            href={martinoUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={martinoUrl ? undefined : 'Link folgt'}
          >
            {partner.buttonLabel}
          </a>
        </div>

        {partner.image.src && (
          <figure className={styles.figure}>
            <PlaceholderImage src={partner.image.src} alt={partner.image.alt} className={styles.image} />
            {partner.image.credit && <figcaption className={styles.credit}>{partner.image.credit}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  );
}
