import { useMemo } from 'react';
import {
  useGamesData,
  useGetFeedName,
  useGetLobbyPageUrl,
  useLoadProvider,
  useProvider
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import CarouselGamesList from '../../../CarouselGamesList';

const MIN_AMOUNT_PROVIDERS_GAMES = 3;

export const GamesFromProvider = ({ casinoType, config, game }) => {
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const { push } = useHistory();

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

  const providerLink = `${lobbyPageUrl}/${providerData.providerId}/all`;

  return (
    <CarouselGamesList
      config={config}
      title={`${t('web.games.list.providergames')} ${providerData.providerName}`}
      games={gamesList}
      displayedItemsCount={12}
      allButton={{
        onClick: () => push(providerLink)
      }}
    />
  );
};
