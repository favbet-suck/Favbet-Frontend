import { useMemo } from 'react';
import { AText, Box, InfoMessage } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { MAX_COUNT_OF_VARIANTS, MAX_WINNING_COEF } from '../../constants';
import { EventOdd, SystemMatrixEntry } from '../../types';
import { factorial } from '../../utils/factorial';
import { getAllCombinations } from '../../utils/getAllCombinations';
import { roundingNumberToCharacter } from '../../utils/roundingNumberToCharacter';
import { TableBody } from '../TableBody/TableBody';

import styles from './index.module.css';

type CalculationsTableProps = {
  eventOdds?: EventOdd[];
  systemX: number;
  systemY: number;
  amount: number | string;
};

export const CalculationsTable = ({
  eventOdds = [],
  systemX,
  systemY,
  amount = 0
}: CalculationsTableProps) => {
  const { t } = useI18n();
  const variantsCount = useMemo(
    () =>
      systemX && systemY
        ? factorial(systemY) /
          (factorial(systemX) * factorial(systemY - systemX))
        : 0,
    [systemX, systemY]
  );
  const isOverLimit = variantsCount > MAX_COUNT_OF_VARIANTS;
  const stake = variantsCount > 0 ? Number(amount) / variantsCount : 0;
  const calcCombinations = getAllCombinations<EventOdd>();

  const { matrix: systemMatrix, totalSumWin } = useMemo<{
    matrix: SystemMatrixEntry[];
    totalSumWin: number;
  }>(() => {
    let totalSum = 0;

    const matrix = calcCombinations(eventOdds, systemX).map((row) => {
      if (variantsCount > MAX_COUNT_OF_VARIANTS) {
        return {
          row: [],
          coefficient: 0,
          winAmount: 0
        };
      }

      const coefficient = row.reduce(
        (prevCoef, coef) => (coef.winning ? prevCoef * Number(coef.coef) : 0),
        1
      );
      const finalCoef =
        coefficient > MAX_WINNING_COEF ? MAX_WINNING_COEF : coefficient;
      const finalStake =
        stake > 0.01 ? Number(roundingNumberToCharacter(stake)) : stake;
      const winAmount = finalCoef * finalStake;
      totalSum += winAmount;

      return {
        row: eventOdds.map(
          ({ coef, index }) =>
            row.find(
              ({ coef: c2, index: i2 }) => c2 === coef && i2 === index
            ) || 0
        ),
        coefficient: finalCoef,
        winAmount
      };
    });

    if (variantsCount > MAX_COUNT_OF_VARIANTS) {
      totalSum += MAX_WINNING_COEF * Number(amount);
    }

    return { matrix, totalSumWin: totalSum };
  }, [amount, calcCombinations, eventOdds, systemX, stake, variantsCount]);

  return (
    <Box direction="column">
      {isOverLimit ? (
        <Box direction="column" data-testid="over-limit">
          <InfoMessage
            data-role="system-bet-calc-info-message-2"
            icon="info"
            className={styles.info}
          >
            <AText breed="R" size="s" color="state_info">
              {t('system-bet-calculator.info.text2')}
            </AText>
          </InfoMessage>
          <AText
            data-role="system-bet-calc-table-winnings"
            breed="R"
            size="s"
            align="left"
            color="state_success"
          >
            {`${t(
              'system-bet-calculator.table.cell3'
            )}: ${roundingNumberToCharacter(totalSumWin)}`}
          </AText>
        </Box>
      ) : (
        <Box direction="column" data-testid="under-limit">
          <Box className={styles.tableHead} align="center">
            <AText
              data-role="system-bet-calc-table-title-hash"
              breed="R"
              size="s"
              color="txt_color_3"
              className={`${styles.headCell} ${styles.firstCell}`}
            >
              {t('system-bet-calculator.table.cell1')}
            </AText>
            {eventOdds.map(({ index, coef, winning }) => (
              <AText
                data-role={`system-bet-calc-table-title-coef-${index}`}
                breed="R"
                size="s"
                color={winning ? `txt_color_3` : 'txt_error'}
                className={`${styles.headCell} ${styles.responsiveCell}`}
                key={index}
              >
                {Number(coef)}
              </AText>
            ))}
            <AText
              data-role="system-bet-calc-table-title-odds"
              breed="R"
              size="s"
              color="txt_color_3"
              className={styles.headCell}
            >
              {t('system-bet-calculator.table.cell2')}
            </AText>
            <AText
              data-role="system-bet-calc-table-title-stake"
              breed="R"
              size="s"
              color="txt_color_3"
              className={styles.headCell}
            >
              {t('system-bet-calculator.table.cell4')}
            </AText>
            <AText
              data-role="system-bet-calc-table-title-winning"
              breed="R"
              size="s"
              color="txt_color_3"
              className={styles.headCell}
            >
              {t('system-bet-calculator.table.cell3')}
            </AText>
          </Box>
          <TableBody systemMatrix={systemMatrix} stake={stake} />
          <AText
            data-role="system-bet-calc-table-winnings"
            className={styles.winnings}
            breed="R"
            size="s"
            align="right"
            color="state_success"
          >
            {`${t(
              'system-bet-calculator.table.cell3'
            )}: ${roundingNumberToCharacter(totalSumWin)}`}
          </AText>
        </Box>
      )}
    </Box>
  );
};
