import { useMemo } from 'react';
import { useI18n } from '@namespace/i18n';
import { useGetFeedName, useLoadProvider } from '../../../../../hooks';
import { useGamesData, useProvider } from '../../../../../store';
import { CasinoTypeUnion, INormalizedGame } from '../../../../../types';
import { GamePlayGamesListBase } from '../GamePlayGamesListBase';

const MIN_AMOUNT_PROVIDERS_GAMES = 3;

export const ProviderGamesSection = ({
  game,
  casinoType
}: {
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
}) => {
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);

  useLoadProvider({
    feedNames: feedName,
    providerId: game.providerId,
    limit: 17
  });

  const providerData = useProvider(game.providerId);

  const gamesData = useGamesData();

  const gamesList = useMemo(
    () =>
      providerData.gamesIds
        ?.filter((gameId) => game.gameCode !== gameId)
        ?.slice(0, 16)
        ?.map((gameId) => gamesData[gameId]) || [],
    [game.gameCode, gamesData, providerData.gamesIds]
  );

  if ((gamesList.length || 0) < MIN_AMOUNT_PROVIDERS_GAMES) {
    return null;
  }

  return (
    <GamePlayGamesListBase
      gamesList={gamesList}
      title={`${t('web.games.list.providergames')} ${providerData.providerName}`}
      casinoType={casinoType}
    />
  );
};
