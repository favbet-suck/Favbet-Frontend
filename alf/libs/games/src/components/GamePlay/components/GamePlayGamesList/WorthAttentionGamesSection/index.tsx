import { LOBBY_GAMES_SECTION_COUNT } from '../../../../../constants';
import { useLoadCasinoFeed } from '../../../../../hooks';
import { useCategories, useGetFeedCategoryGames } from '../../../../../store';
import { CasinoTypeUnion, INormalizedGame } from '../../../../../types';
import { GamePlayGamesListBase } from '../GamePlayGamesListBase';

const MIN_AMOUNT_WORTH_ATTENTION_GAMES = 8;

export const WorthAttentionGamesSection = ({
  seoGamesFeed,
  game,
  casinoType
}: {
  seoGamesFeed: string;
  game: INormalizedGame;
  casinoType: CasinoTypeUnion;
}) => {
  const { isLoaded } = useLoadCasinoFeed({
    feedNames: seoGamesFeed,
    limit: LOBBY_GAMES_SECTION_COUNT
  });

  const categories = useCategories(seoGamesFeed);
  const worthAttenrionCategory = categories?.[0];
  const { title, id: categoryId } = worthAttenrionCategory ?? {};

  const worthAttentionGames = useGetFeedCategoryGames(categoryId, seoGamesFeed);
  const filteredGames = worthAttentionGames.filter(
    (item) => item?.gameCode && item.gameCode !== game?.gameCode
  );

  if (
    !isLoaded ||
    (filteredGames?.length || 0) < MIN_AMOUNT_WORTH_ATTENTION_GAMES
  ) {
    return null;
  }

  return (
    <GamePlayGamesListBase
      gamesList={filteredGames}
      title={title}
      casinoType={casinoType}
    />
  );
};
