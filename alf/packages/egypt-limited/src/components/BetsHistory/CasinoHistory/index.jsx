import {
  CASINO_DATE_FILTER,
  CasinoHistory as CoreCasinoHistory
} from '@namespace/bets';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const normalizeFilterData = (filterData) => {
  const { assets, ...rest } = filterData;

  return { ...rest, ...(assets !== 'all' && { wallet_currency: assets }) };
};

export default ({ id }) => {
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  return (
    <CoreCasinoHistory
      id={id}
      moreBetsButtonSize="l"
      isNeedCopy={true}
      isNeedClock={false}
      noDataImgName="general/bill"
      normalizeFilterData={normalizeFilterData}
      arrowConfig={{
        filterArrowName: 'icons/general/nav/arrow-down',
        arrowSize: 'xs'
      }}
      iconConfig={{
        iconPosition: 'center',
        iconSize: 's',
        fill: false
      }}
      filtersList={['serviceId', 'gameId', 'dateOptionId']}
      partnerFilterConfig={{
        startDate: f
          .getDateTime({ fromUTC: true })
          .startOf('day')
          .minus({ days: 30 })
          .toFormat(DATE_FORMATS_TYPES.API),
        endDate: f
          .getDateTime({ fromUTC: true })
          .startOf('day')
          .plus({ days: 1 })
          .toFormat(DATE_FORMATS_TYPES.API),
        dateOptionId: CASINO_DATE_FILTER[3].value
      }}
      filterClassName={styles.filterClassName}
      classNames={{
        titleClass: styles.title,
        iconClass: styles.icon,
        labelClass: styles.label,
        headerClass: styles.header,
        dateWidthClassName: styles.dateWidth,
        moreBetsClass: styles.moreBets,
        customFont: styles.customFont,
        applyBtnClassName: styles.applyBtn,
        casinoHistoryClass: styles.casinoHistoryClass,
        filterButtonClassName: styles.filterButton,
        betsCasinoWrapperClass: styles.betsCasinoWrapperClass,
        betsCasinoFilterClass: styles.betsCasinoFilterClass,
        casinoHistoryHeaderDate: styles.casinoHistoryHeaderDate,
        customLabelWrapper: styles.customLabelWrapper,
        customContainerItem: styles.customContainerItem,
        customGameResultWrapper: styles.customGameResultWrapper
      }}
    />
  );
};
