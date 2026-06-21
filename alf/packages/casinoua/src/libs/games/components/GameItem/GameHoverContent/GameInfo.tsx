import React from 'react';
import { AText, Box } from '@alf/uikit';
import { INormalizedGame } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';

type GameInfoProps = {
  game: INormalizedGame;
  className?: string;
  isWideGame?: boolean;
};

export const GameInfo: React.FC<GameInfoProps> = ({
  game,
  className = '',
  isWideGame = false
}) => {
  const { t } = useI18n();
  const { gameName, providerName, instaType, maxMultiplier, gameRTP } = game;

  return (
    <Box className={className} direction="column">
      <AText breed="B" size="s" color="txt_color_1">
        {gameName}
      </AText>
      <Box padding="xxs 0 0 0">
        <AText breed="R" size="s" color="txt_color_1">
          {providerName}
        </AText>
      </Box>
      {isWideGame && (
        <Box padding="xxs 0 0 0" direction="column">
          {instaType && (
            <Box padding="0 0 xxs 0">
              <Box padding="0 xxs 0 0">
                <AText breed="R" size="s" color="txt_color_4">
                  {`${t('web.casino.instant.parameter.type')}:`}
                </AText>
              </Box>
              <AText breed="B" size="s" color="txt_color_4">
                {instaType}
              </AText>
            </Box>
          )}
          {maxMultiplier && (
            <Box padding="0 0 xxs 0">
              <Box padding="0 xxs 0 0">
                <AText breed="R" size="s" color="txt_color_4">
                  {`${t('web.casino.instant.parameter.max_multiplier')}:`}
                </AText>
              </Box>
              <AText breed="B" size="s" color="txt_color_4">
                {maxMultiplier}
              </AText>
            </Box>
          )}
          {gameRTP && (
            <Box>
              <Box padding="0 xxs 0 0">
                <AText breed="R" size="s" color="txt_color_4">
                  {`${t('web.casino.instant.parameter.rtp')}:`}
                </AText>
              </Box>
              <AText breed="B" size="s" color="txt_color_4">
                {gameRTP}
              </AText>
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};
