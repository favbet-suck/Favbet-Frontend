import { useMemo } from 'react';
import { AText } from '@alf/uikit';
import { BET_TYPES } from '@namespace/bets/src/constants';
import { useOutcomeCalculation } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import {
  useBasketFields,
  useBetslipStore
} from '../../../../../../../../../../store';

import styles from './index.module.css';

const TotalOdds = ({
  shouldCalculateCoef,
  isOneClickBet,
  isShowCoefOnly = false,
  textSize = 'l'
}) => {
  const { t } = useI18n();
  const outcomeCalculation = useOutcomeCalculation();
  const choosenBets = useBetslipStore('choosenBets');
  const {
    coef,
    type,
    count_variants: variants,
    max_express_coef: maxExpressCoef
  } = useBasketFields(['coef', 'type', 'count_variants', 'max_express_coef']);

  const totalOddsCoef = useMemo(() => {
    if ((shouldCalculateCoef || !coef) && choosenBets.length) {
      const betsReducedCoef = choosenBets.reduce(
        (acc, { outcome_coef: outcomeCoef }) => acc * outcomeCoef,
        1
      );
      return betsReducedCoef > maxExpressCoef
        ? maxExpressCoef
        : betsReducedCoef;
    }
    return coef;
  }, [shouldCalculateCoef, coef, choosenBets, maxExpressCoef]);

  const showOdds = useMemo(
    () =>
      choosenBets.length > 1 &&
      type !== BET_TYPES.SYSTEM &&
      type !== BET_TYPES.MULTI_SYSTEM &&
      !isOneClickBet,
    [choosenBets.length, isOneClickBet, type]
  );

  const showCombs = useMemo(
    () => choosenBets.length > 1 && type === BET_TYPES.SYSTEM,
    [choosenBets, type]
  );

  if (totalOddsCoef) {
    if (showOdds || isShowCoefOnly) {
      return (
        <AText
          size={textSize}
          breed="B"
          color="betslip_txt_color_1"
          className={styles.value}
          data-role="betslip-total-odds"
        >
          {outcomeCalculation(Number(totalOddsCoef))}
        </AText>
      );
    }
  }

  if (showCombs && !isShowCoefOnly) {
    return (
      <AText
        size={textSize}
        breed="B"
        color="betslip_txt_color_1"
        className={styles.value}
      >
        {`${variants} ${t('betslip.stake.combs')}`}
      </AText>
    );
  }

  return null;
};

export default TotalOdds;
