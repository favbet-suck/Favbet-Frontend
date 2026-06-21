import { BetDetails2 as CoreBetDetails } from '@namespace/bets';

import styles from './index.module.css';

export default ({ id }) => (
  <CoreBetDetails
    id={id}
    isNeedCombination={false}
    classNames={{
      betDetailsWrapper: styles.betWrapper
    }}
    infoBlockClassNames={{
      wrapperClass: styles.infoBlockWrapper,
      titleClass: styles.infoBlockTitle,
      liveTitleClass: styles.infoBlockLiveTitle
    }}
    infoClassNames={{
      itemClass: styles.infoItem,
      stateClass: styles.infoState,
      statusClass: styles.infoStatus,
      detailsClass: styles.infoDetails,
      containerClass: styles.infoContainer,
      cashoutButtonClass: styles.infoCashoutButton
    }}
  />
);
