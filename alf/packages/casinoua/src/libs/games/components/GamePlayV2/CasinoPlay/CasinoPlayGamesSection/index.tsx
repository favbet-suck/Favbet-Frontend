import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  useCategory,
  useExcludedActiveBonusGamesList,
  useGetFeedCategoryGames,
  useGetFeedName,
  useLoadCategory
} from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { useGetCasinoShowGameCategory } from '../../../../hooks';
import { GamesSection } from '../../../GamesSection';
import { GamePlayConfig } from '../../types';

type CasinoPlayGamesSectionProps = {
  casinoType: CasinoTypeUnion;
  config: GamePlayConfig;
};

export const CasinoPlayGamesSection = ({
  casinoType,
  config
}: CasinoPlayGamesSectionProps) => {
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);
  const showGameCategoryId = useGetCasinoShowGameCategory(casinoType);
  const category = useCategory(showGameCategoryId, feedName);

  const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

  const categoryGames = useGetFeedCategoryGames(showGameCategoryId, feedName);

  useLoadCategory({
    feedNames: feedName,
    categoryId: showGameCategoryId
  });
  if (isEmpty(categoryGames)) {
    return null;
  }

  return (
    <Box>
      <GamesSection
        // Casino Games config is different from Casino Play config.
        config={config}
        title={t(category?.title || '')}
        games={categoryGames}
        isPlayGamesSectionView={true}
        excludedBonusGamesList={excludedBonusGamesList}
        kind={1}
      />
    </Box>
  );
};
