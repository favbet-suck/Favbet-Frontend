import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { INormalizedGame } from '@namespace/games/src/types';

export const useGenerateUlrToLaunchGame = ({
  serviceUrl,
  game,
  gameBackTo = ''
}: {
  serviceUrl: string;
  game: INormalizedGame;
  gameBackTo?: string;
}) => {
  const { gamePreview } = useGeneralRoutes();

  if (isEmpty(game)) {
    return '';
  }

  const { providerId, gameId } = game;

  return `${serviceUrl}${gamePreview}/${providerId}/${gameId}/?playMode=real${
    gameBackTo ? `&backTo=${gameBackTo}` : ''
  }`;
};
