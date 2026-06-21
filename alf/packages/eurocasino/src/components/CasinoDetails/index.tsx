import { CasinoDetails as CoreCasinoDetails } from '@namespace/bets';

import styles from './index.module.css';

export default () => (
  <CoreCasinoDetails
    isNeedCopy={true}
    isNeedClock={false}
    iconConfig={{
      iconPosition: 'start',
      iconSize: 's'
    }}
    noDataImgName="general/looking_for"
    classNames={{
      titleClass: styles.title,
      iconClass: styles.icon,
      labelClass: styles.label,
      headerClass: styles.header,
      customFont: styles.customFont,
      casinoHistoryHeaderDate: styles.casinoHistoryHeaderDate,
      customGameResultWrapper: styles.customGameResultWrapper
    }}
  />
);
