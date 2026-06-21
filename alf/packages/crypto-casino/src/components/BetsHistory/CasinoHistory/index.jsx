import { Box } from '@alf/uikit';
import {
  CASINO_DATE_FILTER,
  CasinoHistory as CoreCasinoHistory
} from '@namespace/bets';
import { useOtherSettings } from '@namespace/cms';
import { FILTER_ALL_VALUE } from '@namespace/common';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

const normalizeFilterData = (filterData) => {
  const { assets, ...rest } = filterData;
  return { ...rest, ...(assets !== 'all' && { wallet_currency: assets }) };
};

export default ({ id }) => {
  const { f } = useI18n();
  const DATE_FORMATS_TYPES = f.getFormats();

  const { crypto = {} } = useOtherSettings();

  const {
    filterField: { options: optionsSetting = [] }
  } = crypto;

  const OPTIONS = optionsSetting.map(({ value, label }) => ({
    value,
    label,
    iconElement: (
      <Box className={styles.iconWrapper}>
        <img src={`/minio/currencies/wallets/${value}.svg`} alt="" />
      </Box>
    )
  }));

  return (
    <CoreCasinoHistory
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
      filter={{
        assets: {
          label: 'bets.betsCasino.filter.assets',
          key: 'assets',
          position: 3,
          selectClassName: styles.currencySelect,
          options: [
            {
              label: 'personalOffice.filter.options.assets.all',
              value: FILTER_ALL_VALUE
            },
            ...OPTIONS
          ]
        }
      }}
      filtersList={['serviceId', 'gameId', 'assets', 'dateOptionId']}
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
        betsCasinoWrapperClass: styles.betsCasinoWrapperClass,
        casinoHistoryClass: styles.casinoHistoryClass,
        betsCasinoFilterClass: styles.betsCasinoFilterClass,
        casinoHistoryHeaderDate: styles.casinoHistoryHeaderDate,
        customLabelWrapper: styles.customLabelWrapper,
        customContainerItem: styles.customContainerItem,
        customGameResultWrapper: styles.customGameResultWrapper
      }}
      id={id}
    />
  );
};
