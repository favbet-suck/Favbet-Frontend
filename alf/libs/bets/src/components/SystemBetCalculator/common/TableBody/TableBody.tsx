import { Fragment } from 'react';
import { AText, Box } from '@alf/uikit';
import { SystemMatrixEntry } from '../../types';
import { roundingNumberToCharacter } from '../../utils/roundingNumberToCharacter';

import styles from './index.module.css';

type TableBodyProps = {
  systemMatrix: SystemMatrixEntry[];
  stake: number;
};

export const TableBody = ({ systemMatrix, stake }: TableBodyProps) => {
  return (
    <Box direction="column">
      {systemMatrix.map((rowObj, i) => {
        const { row, winAmount, coefficient } = rowObj;
        const key = i;

        return (
          <Box
            data-role={`system-bet-calc-table-row-${key}`}
            align="center"
            key={key}
            className={styles.row}
          >
            <AText
              data-role={`system-bet-calc-table-row-index-${key}`}
              className={styles.firstCell}
              breed="R"
              size="s"
              color="txt_color_3"
            >
              {i + 1}
            </AText>
            {row.map((col, j) => {
              const { coef = 0, winning, key: colKey = 'empty' } = col || {};
              const isLast = j === row.length - 1;
              const finalCoef = coef ? parseFloat(String(coef)) : '';
              if (isLast) {
                return (
                  <Fragment key={`row-${key}-${colKey}`}>
                    <AText
                      data-role={`system-bet-calc-table-row-coef-${colKey}`}
                      className={styles.responsiveCell}
                      breed="R"
                      size="s"
                      color={!winning ? 'txt_error' : 'txt_color_3'}
                    >
                      {finalCoef}
                    </AText>
                    <Box justify="center" align="center" key="row-j">
                      <AText
                        data-role="system-bet-calc-table-row-odds"
                        className={styles.cell}
                        breed="R"
                        size="s"
                        color="txt_color_3"
                      >
                        {roundingNumberToCharacter(coefficient)}
                      </AText>
                      <AText
                        className={styles.cell}
                        breed="R"
                        size="s"
                        color="txt_color_3"
                        data-role="system-bet-calc-table-row-stake"
                      >
                        {roundingNumberToCharacter(stake)}
                      </AText>
                      <AText
                        data-role="system-bet-calc-table-row-winAmount"
                        className={styles.cell}
                        breed="R"
                        size="s"
                        color="txt_color_3"
                      >
                        {roundingNumberToCharacter(winAmount)}
                      </AText>
                    </Box>
                  </Fragment>
                );
              }

              return (
                <AText
                  className={styles.responsiveCell}
                  data-role={`system-bet-calc-table-row-coef-${colKey}`}
                  key={`coef-${key}-${colKey}`}
                  breed="R"
                  size="s"
                  color={!winning ? 'txt_error' : 'txt_color_3'}
                >
                  {finalCoef}
                </AText>
              );
            })}
          </Box>
        );
      })}
    </Box>
  );
};
