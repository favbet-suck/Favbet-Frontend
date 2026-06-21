import React, { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { IGameWinsCoefsSectionProps } from '../types';
import { preparePragmaticGameResults } from './utils';

import styles from './index.module.css';

const GameWinsCoefsSection: React.FC<IGameWinsCoefsSectionProps> = ({
  pragmaticInstantData,
  isGameCardMinimised
}) => {
  const gameResultsPrepared = useMemo(
    () =>
      preparePragmaticGameResults(
        pragmaticInstantData?.results,
        isGameCardMinimised ? 4 : 5
      ),
    [pragmaticInstantData, isGameCardMinimised]
  );

  return (
    <Box
      align="center"
      className={clsx([styles.gameWinsCoefsContainer])}
      data-role="game-wins-coefs-wrapper"
    >
      {gameResultsPrepared.map(({ winCoef, coefSize, id }) => (
        <Box
          key={id}
          className={clsx([
            styles.singleWinCoefBlock,
            styles[`singleWinCoefBlock_${coefSize}`]
          ])}
          data-role="game-win-coef-container"
        >
          <AText
            breed="B"
            className={styles.coefText}
            data-role="game-win-coef"
          >
            {winCoef}
          </AText>
        </Box>
      ))}
    </Box>
  );
};

export default GameWinsCoefsSection;
