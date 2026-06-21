import { isEmpty } from 'lodash-es';
import {
  useCategory,
  useGetFeedName,
  useGetLobbyCategoryGames,
  useLoadCategory
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { useGetCasinoShowGameCategory } from '../../../../hooks';
import { GamesSection } from '../../../GamesSection';

export const CasinoPlayGamesSection = ({ casinoType, config }) => {
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);
  const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);
  const category = useCategory(showGameCategoryId, feedName, casinoType);
  const categoryGames = useGetLobbyCategoryGames(
    showGameCategoryId,
    feedName,
    casinoType
  );

  useLoadCategory({
    feedNames: feedName,
    categoryId: showGameCategoryId,
    casinoType
  });

  if (isEmpty(categoryGames)) {
    return null;
  }

  return (
    <GamesSection
      config={config}
      title={t(category?.title)}
      games={categoryGames}
      viewAll={null}
      isPlayGamesSectionView={true}
      isNeedSlider={true}
      displayedItemsCount={12}
    />
  );
};
