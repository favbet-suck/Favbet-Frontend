import styles from './index.module.css';

export const LanguageFlagComponent = ({ iso }) => (
  <img
    src={`/images/flags/${iso}.svg`}
    alt={iso}
    width="16px"
    height="16px"
    className={styles.flagWrapper}
  />
);
