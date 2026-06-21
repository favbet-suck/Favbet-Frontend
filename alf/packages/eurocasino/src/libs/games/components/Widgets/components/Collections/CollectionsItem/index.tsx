import { forwardRef } from 'react';
import clsx from 'clsx';
import { noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LazyResponsiveImage } from '@namespace/common';
import { useCollectionsSingleCard } from '@namespace/games';
import {
  CasinoTypeUnion,
  ICollectionWidgetCategory
} from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { COLLECTIONS_CARD_TYPE } from '../../../../../constants';

import styles from './index.module.css';

type CollectionsItemProps = {
  category: ICollectionWidgetCategory;
  casinoType: CasinoTypeUnion;
  cardType?: keyof typeof COLLECTIONS_CARD_TYPE;
  onClose?: () => void;
  selectedCategory?: string;
};

// TODO: waiting for popup design
export const CollectionsItem = forwardRef<HTMLDivElement, CollectionsItemProps>(
  (
    { category, casinoType, cardType, onClose = noop, selectedCategory },
    ref
  ) => {
    const { t } = useI18n();
    const { push } = useHistory();
    const {
      title,
      logo,
      collectionCategoryId,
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
        <Box gap="s" className={styles.totalWrapper}>
          <AText breed="B" size="xs" color="txt_color_1">
            {total}
          </AText>
        </Box>
        <Box
          ref={ref}
          className={styles.absoluteWrapper}
          onClick={() => {
            onCardClick();
            push(categoryLink);
          }}
        >
          <LazyResponsiveImage
            className={styles.image}
            draggable="false"
            src={logo}
            srcSetUnitsType="w"
            sizesRange="128-384"
            alt={title}
            width="100%"
            height="100%"
          />
          <AText breed="BU" size="s" color="txt_color_1" align="center">
            {t(title)}
          </AText>
        </Box>
      </Box>
    );
  }
);
