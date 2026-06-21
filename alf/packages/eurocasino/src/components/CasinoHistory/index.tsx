import { DATE_RANGE_FILTER_VALUE } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import BetsCasino from './CasinoHistory';

import styles from './index.module.css';

export default () => {
  const { f, t } = useI18n();

  return (
    <BetsCasino
      isNeedCopy={true}
      isNeedIconOpacity={false}
      isNeedClock={false}
      noDataImgName={null}
      moreBetsButtonSize="xl"
      arrowConfig={{
        filterArrowName: 'icons/general/nav/arrow-down',
        arrowSize: 'xs'
      }}
      iconConfig={{
        iconPosition: 'start',
        iconSize: 's',
        fill: false
      }}
      cancelLabel={t('web.bets.betscasino.filter.daterange.cancel')}
      partnerFilterConfig={{
        startDate: f
          .getDateTime({ fromUTC: true })
          .startOf('day')
          .minus({ days: 30 }),
        endDate: f
          .getDateTime({ fromUTC: true })
          .startOf('day')
          .plus({ days: 1 }),
        dateOptionId: DATE_RANGE_FILTER_VALUE
      }}
      initialFilterDataWhichIsNotInFilterConfig={{
        startDate: f
          .getDateTime({ fromUTC: true })
          .startOf('day')
          .minus({ days: 30 }),
        endDate: f
          .getDateTime({ fromUTC: true })
          .startOf('day')
          .plus({ days: 1 })
      }}
      filterClassName={styles.filterClassName}
      classNames={{
        titleClass: styles.title,
        iconClass: styles.icon,
        labelClass: styles.label,
        headerClass: styles.header,
        moreBetsClass: styles.moreBets,
        customFont: styles.customFont,
        betsCasinoWrapperClass: styles.betsCasinoWrapperClass,
        casinoHistoryClass: styles.casinoHistoryClass,
        betsCasinoFilterClass: styles.betsCasinoFilterClass,
        casinoHistoryHeaderDate: styles.casinoHistoryHeaderDate,
        customLabelWrapper: styles.customLabelWrapper,
        customContainerItem: styles.customContainerItem,
        customGameResultWrapper: styles.customGameResultWrapper,
        noDataWrapperClass: styles.noDataWrapperClass
      }}
    />
  );
};
