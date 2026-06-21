import Param from '../Param';

import styles from './index.module.css';

const OutcomeParam = ({ outcomeParam, letter, isHasParam, className }) =>
  letter || isHasParam ? (
    <span
      className={`
      ${styles.outcomeParam}
      ${isHasParam ? styles.outcomeParamFull : styles.outcomeParamShort}
      ${className}
    `}
    >
      <span className={styles.outcomeLetter}>{letter}</span>
      {isHasParam && <Param param={outcomeParam} />}
    </span>
  ) : (
    <div />
  );

export default OutcomeParam;
