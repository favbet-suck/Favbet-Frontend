import styles from './index.module.css';

export const FilterSkelet = ({
  className,
  underBlockShow = true
}: {
  className?: string;
  underBlockShow?: boolean;
}) => (
  <>
    <div
      data-role="filter-loader"
      className={`${styles.skeletBlock} ${styles.shimer} ${className || ''}`}
    />
    <div
      className={`${styles.underSkeletBlockWrapper} ${
        underBlockShow ? styles.show : styles.hide
      }`}
    >
      <div className={styles.underSkeletBlock}>
        <div className={`${styles.leftBlock} ${styles.shimer}`} />
        <div className={`${styles.rightBlock} ${styles.shimer}`} />
      </div>
      <div className={`${styles.skeletLine} ${styles.shimer}`} />
      <div />
    </div>
  </>
);
