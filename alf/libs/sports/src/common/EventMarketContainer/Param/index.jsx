import styles from './index.module.css';

const Param = ({ param, className = '' }) => (
  <span className={`${styles.paramContainer} ${className}`}>{param}</span>
);

export default Param;
