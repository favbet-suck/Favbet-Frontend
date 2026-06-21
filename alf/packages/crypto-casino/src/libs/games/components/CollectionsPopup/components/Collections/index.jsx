import { useRef } from 'react';
import { Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useGetURLFilters } from '@namespace/games';
import { CollectionsItem } from '../../../Widgets/Collections/components/CollectionsItem';

import styles from './index.module.css';

export const Collections = ({ casinoType, onClose }) => {
  const containerRef = useRef(null);

  const [, selectedCategory] = useGetURLFilters(casinoType);
  const { categoryCollections } = useOtherSettings();

  return (
    <Box flex="1" direction="column" className={styles.contentWrapper}>
      {categoryCollections.length > 0 && (
        <Box
          direction="column"
          className={styles.collectionsSectionsWrapper}
          ref={containerRef}
        >
          <Box className={styles.collectionsWrapper}>
            {categoryCollections.map(({ id, logo, logoActive, title }) => {
              const isActive = selectedCategory === id;

              return (
                <CollectionsItem
                  key={id}
                  collectionCategoryId={id}
                  title={title}
                  isActive={isActive}
                  logo={isActive ? logoActive : logo}
                  casinoType={casinoType}
                  onClose={onClose}
                />
              );
            })}
          </Box>
        </Box>
      )}
    </Box>
  );
};
