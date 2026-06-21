import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { IWideGameInfoProps } from '../types';

import styles from './index.module.css';

export const WideGameInfo: React.FC<IWideGameInfoProps> = ({
  game,
  className = '',
  isGameCardMinimised,
  WagerInfo
}) => {
  const { t } = useI18n();
  const { gameName, providerName, instaType, maxMultiplier, gameRTP } = game;

  return (
    <Box
      className={className}
      direction="column"
      data-role="wide-game-info-section"
    >
      <Box
        className={styles.gameContent}
        justify="between"
        align={isGameCardMinimised ? 'center' : 'start'}
      >
        <AText
          breed="BU"
          size={isGameCardMinimised ? 'l' : 'xl'}
          color="txt_color_4"
          data-role="wide-game-name"
          className={styles.gameName}
        >
          {gameName}
        </AText>
        {WagerInfo}
      </Box>

      <Box padding="xxs 0 0 0" data-role="wide-game-provider-wrapper">
        <AText
          breed="R"
          size={isGameCardMinimised ? 's' : 'm'}
          color="txt_color_4"
          data-role="wide-game-provider-name"
        >
          {providerName}
        </AText>
      </Box>
      <Box
        padding="s 0 0 0"
        direction="column"
        data-role="wide-game-insta-type-wrapper"
      >
        {instaType && (
          <Box padding="0 0 xs 0" data-role="wide-game-insta-type-container">
            <Box
              padding="0 xxs 0 0"
              data-role="wide-game-insta-type-text-wrapper"
            >
              <AText
                breed="R"
                size={isGameCardMinimised ? 's' : 'm'}
                color="txt_color_4"
                data-role="wide-game-insta-type-label-text"
              >
                {`${t('web.casino.instant.parameter.type')}:`}
              </AText>
            </Box>
            <AText
              breed="B"
              size={isGameCardMinimised ? 's' : 'm'}
              color="txt_color_4"
              data-role="wide-game-insta-type-text"
            >
              {instaType}
            </AText>
          </Box>
        )}
        {maxMultiplier && (
          <Box padding="0 0 xs 0" data-role="wide-game-max-multiplier-wrapper">
            <Box
              padding="0 xxs 0 0"
              data-role="wide-game-max-multiplier-container"
            >
              <AText
                breed="R"
                size={isGameCardMinimised ? 's' : 'm'}
                color="txt_color_4"
                data-role="wide-game-max-multiplier-text-label"
              >
                {`${t('web.casino.instant.parameter.max_multiplier')}:`}
              </AText>
            </Box>
            <AText
              breed="B"
              size={isGameCardMinimised ? 's' : 'm'}
              color="txt_color_4"
              data-role="wide-game-max-multiplier-text"
            >
              {maxMultiplier}
            </AText>
          </Box>
        )}
        {gameRTP && (
          <Box data-role="wide-game-rtp-wrapper">
            <Box padding="0 xxs 0 0" data-role="wide-game-rtp-label-wrapper">
              <AText
                breed="R"
                size={isGameCardMinimised ? 's' : 'm'}
                color="txt_color_4"
                data-role="wide-game-rtp-label-text"
              >
                {`${t('web.casino.instant.parameter.rtp')}:`}
              </AText>
            </Box>
            <AText
              breed="B"
              size={isGameCardMinimised ? 's' : 'm'}
              color="txt_color_4"
              data-role="wide-game-rtp-text"
            >
              {gameRTP}
            </AText>
          </Box>
        )}
      </Box>
    </Box>
  );
};
