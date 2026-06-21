import { BetsHistory as CoreBetsHistory } from '@namespace/bets';

import styles from './index.module.css';

export default ({ id }) => {
  return (
    <CoreBetsHistory
      noDataImgName="general/bill"
      filterList={['resultStatus', 'cardType', 'dateOptionId']}
      classNames={{
        betsSportWrapperClass: styles.betsSportWrapper,
        betsSportFilterContainerClass: styles.betsSportFilterContainer,
        betsSportHistoryClass: styles.betsSportHistory,
        showMoreButtonClass: styles.showMoreButtonClass
      }}
      id={id}
    />
  );
};
