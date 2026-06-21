import { CasinoDetails as CoreCasinoDetails } from '@namespace/bets';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

export default ({ id }) => {
  const { assets = '' } = useSearchParams();

  const normalizeFilterData = (filterData) => {
    return {
      ...filterData,
      ...(assets && assets !== 'all' && { wallet_currency: assets })
    };
  };

  return (
    <CoreCasinoDetails
      isNeedCopy={true}
      normalizeFilterData={normalizeFilterData}
      isNeedClock={false}
      noDataImgName="general/bill"
      iconConfig={{
        iconPosition: 'center',
        iconSize: 's',
        fill: false
      }}
      classNames={{
        titleClass: styles.title,
        iconClass: styles.icon,
        labelClass: styles.label,
        headerClass: styles.header,
        customFont: styles.customFont,
        showMoreClass: styles.showMore,
        casinoHistoryHeaderDate: styles.casinoHistoryHeaderDate,
        customContainerItem: styles.customContainerItem,
        customGameResultWrapper: styles.customGameResultWrapper,
        dateWidthClassName: styles.dateWidth
      }}
      id={id}
    />
  );
};
