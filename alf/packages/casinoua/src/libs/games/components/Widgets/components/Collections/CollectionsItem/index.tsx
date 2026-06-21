import { forwardRef } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LazyResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useCollectionsSingleCard } from '@namespace/games';
import {
  CasinoTypeUnion,
  ICollectionWidgetCategory
} from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { COLLECTIONS_CARD_TYPE } from '../../../../../constants';
import { CollectionsGamesItem } from '../CollectionsGamesItem';

import styles from './index.module.css';

type CollectionsItemProps = {
  category: ICollectionWidgetCategory;
  casinoType: CasinoTypeUnion;
  cardType?: keyof typeof COLLECTIONS_CARD_TYPE;
  onClose?: () => void;
  selectedCategory?: string;
};

export const CollectionsItem = forwardRef<HTMLDivElement, CollectionsItemProps>(
  (
    { category, casinoType, cardType, onClose = noop, selectedCategory },
    ref
  ) => {
    const { t } = useI18n();
    const { isDesktop } = useDeviceStore();
    const { push } = useHistory();
    const {
      title,
      logo,
      collectionCategoryId,
      categoryGames,
      total,
      onCardClick,
      categoryLink
    } = useCollectionsSingleCard({ onClose, casinoType, category });

    const isPopupType = cardType === COLLECTIONS_CARD_TYPE.POPUP_TYPE;

    // TODO: I had to create an absoluteWrapper block with absolute positioning because
    // without it the slider would break and become too wide if padding/gap was added to it.
    return (
      <Box
        ref={ref}
        className={clsx([
          styles.wrapper,
          isPopupType && styles.wrapperPopup,
          selectedCategory === collectionCategoryId && styles.wrapperSelected
        ])}
      >
        <Box className={styles.bg} />
        <Box
          ref={ref}
          className={styles.absoluteWrapper}
          onClick={() => {
            onCardClick();
            push(categoryLink);
          }}
        >
          <Box className={styles.contentWrapper}>
            <Box className={styles.content}>
              <Box gap="s" className={styles.title}>
                <AText breed="BU" size="l" color="txt_color_5">
                  {t(title)}
                </AText>
                <AText breed="BU" size="l" color="txt_color_5">
                  {`(${total})`}
                </AText>
              </Box>

              <Box className={styles.gamesWrapper}>
                {categoryGames.map((game) => {
                  return (
                    <CollectionsGamesItem
                      key={game.gameId}
                      game={game}
                      casinoType={casinoType}
                    />
                  );
                })}
              </Box>
              <LazyResponsiveImage
                className={styles.image}
                draggable="false"
                src={logo}
                srcSetUnitsType="w"
                sizes="100px"
                sizesRange="128-384"
                alt={title}
                width="100%"
                height="100%"
              />
            </Box>
          </Box>
          {isPopupType && !isDesktop && (
            <Icon name="icons/general/right" className={styles.iconRight} />
          )}
        </Box>
      </Box>
    );
  }
);
