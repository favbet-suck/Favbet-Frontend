import { BetsHistory as CoreBetsHistory } from '@namespace/bets';

import styles from './index.module.css';

export default ({ id }) => {
  return (
    <CoreBetsHistory
      id={id}
      showMoreProps={{ size: 'l' }}
      filterList={['resultStatus', 'simpleCardType', 'dateOptionId']}
      betHeaderClassNames={{
        dateClass: styles.betSportDate,
        copyTextClass: styles.betSportCopyText,
        copyIconClass: styles.betSportCopyIcon,
        topInfoClass: styles.betSportTopInfo,
        textClass: styles.betSportText,
        betInfoRowClass: styles.betSportInfoRow,
        copyTextWrapperClass: styles.betSportCopyTextWrapper,
        titleClass: styles.betSportTitle,
        detailsButtonClass: styles.betSportDetailsButton,
        cashoutBigWrapperClass: styles.betSportCashoutBigWrapper
      }}
      betListClassNames={{
        betItemContainerClass: styles.betSportItemContainer,
        moreEventsButtonClass: styles.betSportMoreEventsButton
      }}
      classNames={{
        betsSportWrapperClass: styles.betsSportWrapper,
        betsSportFilterClass: styles.betsSportFilter,
        betsSportApplyBtnClassName: styles.betsSportApplyBtn,
        betsSportFilterButtonClassName: styles.betsSportFilterButton,
        betsSportFilterContainerClass: styles.betsSportFilterContainer,
        betsSportHistoryClass: styles.betsSportHistory,
        betsSportHistoryClassEmpty: styles.betsSportHistoryEmpty
      }}
    />
  );
};
