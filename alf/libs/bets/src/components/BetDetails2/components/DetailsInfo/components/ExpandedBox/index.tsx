import { Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { BET_RESULT_STATUS } from '../../../../../../constants';
import { ExpandedCell } from '../ExpandedCell';

import styles from '../../index.module.css';

type ExpandedBoxBet = {
  taxSumIn?: number | string;
  cardSumIn?: number | string;
  cardSumWin?: number | string;
  taxSumOut?: number | string;
  cardCurrency?: string;
  cardResult?: string;
};

type ExpandedBoxProps = {
  bet?: ExpandedBoxBet;
};

export const ExpandedBox = ({ bet = {} }: ExpandedBoxProps) => {
  const {
    taxSumIn = 0,
    cardSumIn = 0,
    cardSumWin = 0,
    taxSumOut = 0,
    cardCurrency = '',
    cardResult
  } = bet;
  const { t } = useI18n();

  return (
    <Box padding="s m" className={styles.expandedDetailsWrapper}>
      <Box direction="column" className={styles.expandedDetailsContainer}>
        <ExpandedCell
          header={t('bets.betsDetails.info.mt')}
          data={Number(taxSumIn).toFixed(2)}
          currency={cardCurrency}
        />
        <ExpandedCell
          header={t('bets.betsDetails.info.payment')}
          data={`${(Number(taxSumIn) + Number(cardSumIn)).toFixed(2)}`}
          currency={cardCurrency}
        />
        <ExpandedCell
          header={t(
            `bets.betsDetails.info.${
              cardResult === BET_RESULT_STATUS.UNDEFINED
                ? 'possibleGain'
                : 'gain'
            }`
          )}
          data={cardSumWin || '00.00'}
          currency={cardCurrency}
        />
        <ExpandedCell
          header={t('bets.betsDetails.info.tax')}
          data={Number(taxSumOut).toFixed(2)}
          currency={cardCurrency}
        />
      </Box>
    </Box>
  );
};
