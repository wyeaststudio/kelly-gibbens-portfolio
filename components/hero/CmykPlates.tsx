import styles from './CmykPlates.module.css';

export default function CmykPlates() {
  return (
    <div
      className={styles.placeholder}
      role="img"
      aria-label="CMYK plate composition placeholder"
      data-component="CmykPlates"
    >
      <span className={`${styles.plate} ${styles.cyan}`} aria-hidden="true" />
      <span
        className={`${styles.plate} ${styles.magenta}`}
        aria-hidden="true"
      />
      <span
        className={`${styles.plate} ${styles.yellow}`}
        aria-hidden="true"
      />
      <span className={`${styles.plate} ${styles.key}`} aria-hidden="true" />
    </div>
  );
}
