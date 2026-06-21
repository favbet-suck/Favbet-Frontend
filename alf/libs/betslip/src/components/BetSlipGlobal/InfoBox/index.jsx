import { useMemo } from 'react';
import { AText, Box } from '@alf/uikit';
import { BET_TYPES } from '@namespace/bets/src/constants';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useBasketFields, useNonBonusBetsCount } from '../../../store';
import TotalOdds from '../../BetSlip/components/ActiveStep/components/Stake/components/BetSumInput/components/TotalOdds';

import styles from './index.module.css';

export const InfoBox = ({ showMultiBetslipLabels, labels, active }) => {
  const { t } = useI18n();
  const betsCounter = useNonBonusBetsCount();
  const { type: basketType, bets } = useBasketFields(['type', 'bets']);

  const betType = useMemo(
    () => Object.keys(BET_TYPES).find((type) => BET_TYPES[type] === basketType),
    [basketType]
  );

  return (
    <Box
      data-role="betslip-global-wrapper"
      className={styles.container}
      justify="between"
      align="center"
    >
      <Box align="center" className={styles.info}>
        <AText
          data-role="betslip-global-title"
          breed="B"
          size="s"
          color="betslip_counter_txt_2"
          className={styles.count}
        >
          {betsCounter}
        </AText>
        <AText
          data-role="betslip-global-counter"
          size="l"
          breed="R"
          color="betslip_txt_color_1"
          className={styles.betType}
        >
          {t(
            `betslip.infoBox.${
              bets?.length > 0 ? betType?.toLowerCase() : 'betslip'
            }`
          )}
          {showMultiBetslipLabels ? `(${labels[active]})` : ''}
        </AText>
        <TotalOdds isShowCoefOnly={true} textSize="l" />
      </Box>
      <Icon
        name="icons/general/nav/arrow-up"
        color="btn_primary_bg_color_5"
        size="m"
      />
    </Box>
  );
};
