import styles from './index.module.css';

export const DropdownIcon = ({ icon, title }) => (
  <img src={icon} alt={title} className={styles.dropdownIcon} />
);
