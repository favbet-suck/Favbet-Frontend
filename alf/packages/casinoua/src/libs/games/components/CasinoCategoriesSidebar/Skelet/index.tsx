import styles from './index.module.css';

export const Skelet = () => (
  <>
    <div className={`${styles.skeletBlock} ${styles.top} ${styles.shimer}`} />
    <div
      className={`${styles.skeletBlock} ${styles.bottom} ${styles.shimer}`}
    />
  </>
);
