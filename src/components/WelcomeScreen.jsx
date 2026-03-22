import styles from './WelcomeScreen.module.css';
import { SUGGESTED_QUESTIONS } from '../data/marvelKnowledge';

export default function WelcomeScreen({ onQuestion }) {
  return (
    <div className={styles.wrapper}>
      {/* Arc reactor visual */}
      <div className={styles.reactor}>
        <div className={styles.reactorOuter}>
          <div className={styles.reactorMid}>
            <div className={styles.reactorCore}>
              <div className={styles.reactorInner} />
            </div>
          </div>
        </div>
        <div className={styles.reactorRing1} />
        <div className={styles.reactorRing2} />
      </div>

      <div className={styles.titleBlock}>
        <div className={styles.subtitle}>STARK INDUSTRIES — DIVISION VII</div>
        <h1 className={styles.title}>
          <span className={styles.titleJ}>J</span>ARVIS
        </h1>
        <div className={styles.tagline}>
          Just A Rather Very Intelligent System
        </div>
        <p className={styles.desc}>
          Your personal Marvel intelligence interface. Ask me anything about the MCU, characters, storylines, or the multiverse.
        </p>
      </div>

      <div className={styles.suggestionsLabel}>
        <span className={styles.labelLine} />
        <span>SUGGESTED QUERIES</span>
        <span className={styles.labelLine} />
      </div>

      <div className={styles.grid}>
        {SUGGESTED_QUESTIONS.map((q, i) => (
          <button
            key={i}
            className={styles.chip}
            onClick={() => onQuestion(q)}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <span className={styles.chipArrow}>›</span>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
