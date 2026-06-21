import { useRef } from 'react';
import { Box } from '@alf/uikit';
import { useFixScroll } from '@namespace/common';
import {
  useGetURLFilters,
  usePrepareCollectionsCategories,
  WIDGET_TYPES
} from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { COLLECTIONS_CARD_TYPE } from '../../../constants';
import { CollectionsItem } from '../../Widgets/components/Collections/CollectionsItem';

import styles from './index.module.css';

type CollectionsProps = {
  casinoType: CasinoTypeUnion;
  onClose: () => void;
};

export const Collections = ({ casinoType, onClose }: CollectionsProps) => {
  const containerRef = useRef(null);
  useFixScroll('GamesProviders', containerRef, true);
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const isCollections = selectedProvider === WIDGET_TYPES.COLLECTIONS;

  const mergeCategories = usePrepareCollectionsCategories(casinoType, 3);

  return (
    <Box
      flex="1"
      direction="column"
      className={styles.providersSectionsContainer}
    >
      {mergeCategories.length && (
        <Box
          direction="column"
          className={styles.providersSectionsWrapper}
          ref={containerRef}
        >
          <Box className={styles.providersWrapper}>
            {mergeCategories.map((category) => (
              <CollectionsItem
                cardType={COLLECTIONS_CARD_TYPE.POPUP_TYPE}
                key={category.id}
                category={category}
                casinoType={casinoType}
                onClose={onClose}
                selectedCategory={isCollections ? selectedCategory : ''}
              />
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
};
