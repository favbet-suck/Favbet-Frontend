import { FC, memo } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useColorScheme } from '@namespace/themes';
import { useCollectionsSingleCard } from '../../../../hooks';
import {
  CasinoTypeUnion,
  IGamesCategoryWidget,
  INormalizedGame
} from '../../../../types';
import { AmountChip } from '../../components/AmountChip';
import { CollectionSingleGameItem } from '../CollectionSingleGameItem';

import styles from './index.module.css';

interface SingleCollectionCardProps {
  category: IGamesCategoryWidget;
  casinoType: CasinoTypeUnion;
  onClose?: () => void;
  selectedCategory?: string;
}

export const SingleCollectionCard: FC<SingleCollectionCardProps> = memo(
  ({ category, casinoType, onClose = noop, selectedCategory }) => {
    const { t } = useI18n();
    const { isDarkModeEnabled } = useColorScheme();

    const {
      title,
      logo,
      collectionCategoryId,
      categoryGames,
      total,
      onCardClick,
      categoryLink
    } = useCollectionsSingleCard({ onClose, casinoType, category });

    return (
      <LocalizedLink to={categoryLink} onClick={onCardClick}>
        <Box
          className={clsx([styles.collectionCardWrapper])}
          data-role="collection-card-wrapper"
        >
          <Box
            className={clsx([
              styles.collectionCard,
              selectedCategory === collectionCategoryId &&
                styles.collectionCardSelected
            ])}
            data-role="collection-card"
          >
            <Box
              className={clsx([styles.bg, isDarkModeEnabled && styles.bgDark])}
              data-role="collection-card-bg"
            />
            <Box className={styles.content} data-role="collection-card-content">
              <Box
                className={styles.collectionCardTopSection}
                data-role="collection-card-top-section"
              >
                <Box
                  className={styles.titleSection}
                  data-role="collection-card-title-section"
                >
                  <img
                    className={styles.image}
                    draggable="false"
                    src={logo}
                    alt={collectionCategoryId}
                    width="100%"
                    height="100%"
                    data-role="collection-card-category-icon"
                  />
                  <AText
                    breed="BU"
                    size="xl"
                    color="txt_color_4" // SHOULD BE CHANGED ON txt_color_4 AFTER FIXED CARD BACKGROUND
                    className={styles.titleText}
                    data-role="collection-card-category-name"
                  >
                    {t(title)}
                  </AText>
                </Box>
                <AmountChip amount={total} />
              </Box>

              <Box className={styles.gamesWrapper} data-role="games-wrapper">
                {categoryGames.map((game: INormalizedGame, index: number) => {
                  return (
                    <CollectionSingleGameItem
                      key={game.gameId}
                      game={game}
                      casinoType={casinoType}
                      index={index}
                      collectionName={collectionCategoryId}
                    />
                  );
                })}
              </Box>
            </Box>
          </Box>
        </Box>
      </LocalizedLink>
    );
  }
);
