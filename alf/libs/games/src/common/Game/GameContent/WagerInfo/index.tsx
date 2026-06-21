import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { IWagerInfoProps } from '../types';

export const WagerInfo: React.FC<IWagerInfoProps> = ({
  className = '',
  isGameWagerExcluded,
  isGameCardMinimised
}) => {
  const { t } = useI18n();

  return (
    <Box
      className={className}
      direction="column"
      data-role="game-wager-info-wrapper"
    >
      <AText
        color="txt_color_4"
        size={isGameCardMinimised ? 'xs' : 's'}
        align="center"
        data-role="game-wager-info"
      >
        {t(`web.games.${isGameWagerExcluded ? t('nowager') : t('iswager')}`)}
      </AText>
    </Box>
  );
};
