import { useRef } from 'react';
import { Box } from '@alf/uikit';
import { useGetURLFilters, WIDGET_TYPES } from '@namespace/games';
import { LobbyWidgetItem } from '../../../../common/LobbyWidgetCarousel/components/LobbyWidgetItem';
import { useWidgetCategoriesWithLink } from '../../../../hooks/useWidgetCategoriesWithLink';

import styles from './index.module.css';

export const Collections = ({
  casinoType,
  onClose,
  isCollectionPopup = false,
  isCasinoCollections = false
}) => {
  const containerRef = useRef(null);

  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const isCollections = selectedProvider === WIDGET_TYPES.COLLECTIONS;

  const preparedCategories = useWidgetCategoriesWithLink(casinoType);

  return (
    <Box flex="1" direction="column" className={styles.contentWrapper}>
      {preparedCategories.length && (
        <Box
          direction="column"
          className={styles.collectionsSectionsWrapper}
          ref={containerRef}
        >
          <Box className={styles.collectionsWrapper}>
            {preparedCategories.map((category) => (
              <LobbyWidgetItem
                key={category.gameId}
                item={category}
                onClose={onClose}
                isCollectionPopup={isCollectionPopup}
                isCasinoCollections={isCasinoCollections}
                selectedItem={isCollections && selectedCategory}
              />
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
};
