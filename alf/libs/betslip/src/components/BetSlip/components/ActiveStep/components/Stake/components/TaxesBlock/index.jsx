import { useCallback, useState } from 'react';
import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  BET_TYPE_COMPLEX_SYSTEM,
  BET_TYPE_SYSTEM
} from '../../../../../../../../constants';
import { useBasketFields } from '../../../../../../../../store';
import TaxLine from './components/TaxLine';

import styles from './index.module.css';

const TaxesBlock = () => {
  const { t } = useI18n();

  const [collapsed, setCollapsed] = useState(true);

  const toggleDetails = useCallback(() => {
    setCollapsed(!collapsed);
  }, [collapsed, setCollapsed]);

  const {
    bet_sum_in: betSumIn,
    bet_sum_out: betSumOut,
    sum_in_taxes: sumInTaxes,
    sum_out_taxes: sumOutTaxes,
    min_win: minWin,
    min_win_sum_out_taxes: minWinSumOutTaxes,
    currency,
    type
  } = useBasketFields([
    'bet_sum_in',
    'bet_sum_out',
    'sum_in_taxes',
    'sum_out_taxes',
    'min_win',
    'min_win_sum_out_taxes',
    'currency',
    'type'
  ]);

  const detailedData = [
    {
      label: t('betslip.taxInfo.betTax'),
      value: Number(sumInTaxes).toFixed(2)
    },
    {
      label: t('web.betslip.button.possiblewin'),
      value: Number(betSumOut).toFixed(2)
    },
    {
      label: t('betslip.taxInfo.winTax'),
      value: Number(sumOutTaxes).toFixed(2)
    },
    ...([BET_TYPE_SYSTEM, BET_TYPE_COMPLEX_SYSTEM].includes(type)
      ? [
          {
            label: t('betslip.taxInfo.minTaxedWin'),
            value: (Number(minWin) - Number(minWinSumOutTaxes)).toFixed(2)
          },
          {
            label: t('betslip.taxInfo.minWinTax'),
            value: Number(minWinSumOutTaxes).toFixed(2)
          }
        ]
      : [])
  ];

  return (
    <div className={styles.general}>
      <Box className={styles.container}>
        <div>
          <Icon
            onClick={toggleDetails}
            name={`icons/general/nav/${collapsed ? 'arrow-down' : 'arrow-up'}`}
            size="m"
            color="betslip_txt_color_1"
            className={styles.chevron}
          />
        </div>
        <TaxLine
          label={t('betslip.taxInfo.betSum')}
          value={Number(betSumIn).toFixed(2)}
          currency={currency}
          align="center"
        />
      </Box>
      <div className={`${styles.taxDetails} ${collapsed ? styles.hidden : ''}`}>
        <div className={styles.taxLines}>
          {detailedData.map((tax) => (
            <TaxLine
              label={tax.label}
              value={tax.value}
              key={tax.label}
              currency={currency}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaxesBlock;
