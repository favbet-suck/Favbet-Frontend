import { CasinoDetails as CoreCasinoDetails } from '@namespace/bets';

import styles from './index.module.css';

export default () => (
  <CoreCasinoDetails
    isNeedCopy={true}
    iconConfig={{
      iconPosition: 'center',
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
      customContainerItem: styles.customContainerItem,
      customGameResultWrapper: styles.customGameResultWrapper
    }}
  />
);
