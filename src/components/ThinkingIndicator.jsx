import styles from './ThinkingIndicator.module.css';

export default function ThinkingIndicator() {
  return (
    <div className={styles.row}>
      <div className={styles.avatar}>
        <span className={styles.j}>J</span>
      </div>
      <div className={styles.bubble}>
        <div className={styles.label}>
          <span>J.A.R.V.I.S. PROCESSING</span>
          <div className={styles.scanner} />
        </div>
        <div className={styles.dots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
      </div>
    </div>
  );
}
