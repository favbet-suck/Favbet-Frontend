import { memo, useMemo } from 'react';
import { Box } from '@alf/uikit';
import { CoreList } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import {
  useGetCasinoCategoryFavorite,
  useGetCasinoRecommendedCategory,
  useGetFeedName,
  useGetLobbyPageUrl,
  useLoadBurgerCasinoData
} from '../../hooks';
import { useCategories } from '../../store';
import type { CasinoTypeUnion, IGamesConfig } from '../../types';

import styles from './index.module.css';

type Props = {
  onClick?: (id: string) => void;
  config?: Record<string, unknown>;
  casinoType: CasinoTypeUnion;
};

type TypedConfig = Pick<
  IGamesConfig,
  'showLobbyCategory' | 'showFavoritesCategory' | 'showRecommendedCategory'
>;

const CasinoCommonBurgerMenu = ({
  onClick,
  config = {},
  casinoType
}: Props) => {
  const {
    showLobbyCategory = true,
    showFavoritesCategory,
    showRecommendedCategory
  }: TypedConfig = config;
  const showFavoritesCategoryBool = Boolean(showFavoritesCategory);
  const { t } = useI18n();
  const feedName = useGetFeedName(casinoType);
  const categories = useCategories(feedName);
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const favoriteCategory = useGetCasinoCategoryFavorite({
    showFavoritesCategory: showFavoritesCategoryBool,
    lobbyPageUrl
  });
  const recommendedCategory = useGetCasinoRecommendedCategory({
    showRecommendedCategory: Boolean(showRecommendedCategory),
    lobbyPageUrl,
    casinoType,
    feedName
  });

  useLoadBurgerCasinoData({ feedNames: feedName });

  const lobbyCategory = useMemo(
    () =>
      showLobbyCategory
        ? [
            {
              id: 'lobby',
              title: 'games.lobby',
              link: `${lobbyPageUrl}/`
            }
          ]
        : [],
    [showLobbyCategory, lobbyPageUrl]
  );

  const items = useMemo(
    () =>
      [
        ...lobbyCategory,
        ...favoriteCategory,
        ...recommendedCategory,
        ...categories
      ].map(({ id, title, ...rest }) => ({
        title: t(title),
        id,
        link: ('link' in rest && rest.link) || `${lobbyPageUrl}/${id}`
      })),
    [
      lobbyCategory,
      favoriteCategory,
      recommendedCategory,
      categories,
      t,
      lobbyPageUrl
    ]
  );

  const classNames = useMemo(
    () => ({
      listItemClass: styles.listItemClass
    }),
    []
  );

  return (
    <Box className={styles.itemsWrapper}>
      <CoreList items={items} classNames={classNames} onClick={onClick} />
    </Box>
  );
};

export default memo(CasinoCommonBurgerMenu);
