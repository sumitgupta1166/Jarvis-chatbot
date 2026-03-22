import styles from './ErrorBanner.module.css';

export default function ErrorBanner({ message, onDismiss }) {
  return (
    <div className={styles.banner}>
      <div className={styles.icon}>!</div>
      <div className={styles.content}>
        <span className={styles.label}>SYSTEM ERROR</span>
        <span className={styles.msg}>{message}</span>
      </div>
      <button className={styles.dismiss} onClick={onDismiss}>✕</button>
    </div>
  );
}
