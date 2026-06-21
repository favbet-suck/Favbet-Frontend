import { BetDetails2 as CoreBetDetails } from '@namespace/bets';

import styles from './index.module.css';

export default ({ id }) => (
  <CoreBetDetails
    classNames={{
      betDetailsWrapper: styles.betDetailsWrapper
    }}
    id={id}
    isNeedCombination={false}
  />
);
