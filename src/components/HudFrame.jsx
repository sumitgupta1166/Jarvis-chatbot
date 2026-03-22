import styles from './HudFrame.module.css';

export default function HudFrame() {
  return (
    <>
      {/* Corner brackets */}
      <div className={`${styles.corner} ${styles.tl}`}>
        <div className={styles.cornerInner} />
      </div>
      <div className={`${styles.corner} ${styles.tr}`}>
        <div className={styles.cornerInner} />
      </div>
      <div className={`${styles.corner} ${styles.bl}`}>
        <div className={styles.cornerInner} />
      </div>
      <div className={`${styles.corner} ${styles.br}`}>
        <div className={styles.cornerInner} />
      </div>

      {/* Top status bar */}
      <div className={styles.topBar}>
        <div className={styles.statusItem}>
          <span className={styles.dot} />
          <span>SYS: ONLINE</span>
        </div>
        <div className={styles.logo}>
          <span className={styles.logoJ}>J</span>
          <span className={styles.logoText}>.A.R.V.I.S.</span>
        </div>
        <div className={styles.statusItem}>
          <span>STARK INDUSTRIES</span>
          <span className={`${styles.dot} ${styles.dotGold}`} />
        </div>
      </div>

      {/* Bottom status bar */}
      <div className={styles.bottomBar}>
        <span className={styles.statusSmall}>MCU INTELLIGENCE DATABASE v7.3.1</span>
        <div className={styles.bars}>
          {[85, 92, 67, 100, 78].map((w, i) => (
            <div key={i} className={styles.bar}>
              <div className={styles.barFill} style={{ width: `${w}%`, animationDelay: `${i * 0.3}s` }} />
            </div>
          ))}
        </div>
        <span className={styles.statusSmall}>UPLINK: SECURE</span>
      </div>
    </>
  );
}
