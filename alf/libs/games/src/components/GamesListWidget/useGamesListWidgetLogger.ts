import { useCallback } from 'react';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { useComponentConfig } from '@namespace/cms';
import { INormalizedGame } from '../../types';

type UseGamesListWidgetLoggerPropsType = {
  categoryId: string;
  categoryName: string;
};

const AMPLITUDE_SECTION_NAME = 'general_lobby';

export const useGamesListWidgetLogger = ({
  categoryId,
  categoryName
}: UseGamesListWidgetLoggerPropsType) => {
  const config = useComponentConfig();
  const { casinoType } = config;
  const logAmplitude = useLogAmplitude();

  const onViewAllClick = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_CATEGORY_OPEN,
      attributes: {
        category_name: categoryId,
        section_name: AMPLITUDE_SECTION_NAME
      }
    });

    logAction(LOG_ACTIONS.CASINO_VIEW_ALL, {
      casinoType,
      sectionName: categoryName
    });
  }, [casinoType, categoryName, logAmplitude, categoryId]);

  const onGameClick = useCallback(
    (game: INormalizedGame) => {
      logAmplitude({
        actionName: LOG_ACTIONS.CASINO_GAME_OPEN,
        attributes: {
          game_name: game.gameId,
          game_id: Number(game.launchGameId),
          provider_name: game.providerId,
          game_mode: 'real_money',
          category_name: categoryId,
          section_name: AMPLITUDE_SECTION_NAME
        }
      });
    },
    [logAmplitude, categoryId]
  );

  return {
    onGameClick,
    onViewAllClick
  };
};
