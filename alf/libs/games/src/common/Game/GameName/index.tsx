import React from 'react';
import clsx from 'clsx';
import { isNil } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { IGameNameProps } from './types';

import styles from './index.module.css';

const GameName: React.FC<IGameNameProps> = ({
  gameName,
  gameLiveData,
  isGameCardMinimised
}) => {
  const tableOpen = gameLiveData?.tableOpen;

  return (
    <Box className={styles.wrapper} data-role="game-name-wrapper">
      <Box
        align="center"
        className={clsx([
          isGameCardMinimised
            ? styles.nameAndIndicatorWrapperMinimised
            : styles.nameAndIndicatorWrapper,
          gameLiveData && styles.withLiveData
        ])}
        data-role="game-name-container"
      >
        {!gameLiveData?.isPragmaticInstantLiveData && !isNil(tableOpen) ? ( // pragmatic live info as of now
          <Box
            className={clsx([
              isGameCardMinimised
                ? styles.tableOpenIndicatorMinimised
                : styles.tableOpenIndicator,
              tableOpen ? styles.open : styles.closed
            ])}
            data-role="game-name-is-table-open-indicator"

            // className={`${styles.tableOpenIndicator} ${
            //   tableOpen ? styles.open : styles.closed
            // }`}
          />
        ) : null}
        <AText
          breed="RU"
          size={isGameCardMinimised ? 'xs' : 'm'}
          color="txt_color_4"
          data-role="game-name-text"
        >
          {gameName}
        </AText>
      </Box>
    </Box>
  );
};

export default GameName;
