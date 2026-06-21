import {
  CASINO_DATE_FILTER,
  CasinoHistory as CoreCasinoHistory
} from '@namespace/bets';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export default ({ id }: { id: string }) => {
  const { f, t } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  return (
    <CoreCasinoHistory
      isNeedCopy={true}
      isNeedIconOpacity={false}
      arrowConfig={{
        filterArrowName: 'icons/general/nav/arrow-down',
        arrowSize: 'xs'
      }}
      iconConfig={{
        iconPosition: 'center',
        iconSize: 's',
        fill: false
      }}
      cancelLabel={t('web.bets.betscasino.filter.daterange.cancel')}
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
      id={id}
    />
  );
};
