import styles from './index.module.css';

export const FilterSkeleton = () => (
  <div className={styles.skeletWrapper}>
    <div className={`${styles.skeletLine} ${styles.shimer}`} />
  </div>
);
