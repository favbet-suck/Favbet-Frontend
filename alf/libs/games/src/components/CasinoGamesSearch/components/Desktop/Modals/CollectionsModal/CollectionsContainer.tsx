import { Box } from '@alf/uikit';
import { SingleCollectionCard } from '../../../../../../common/Widgets/Collections/SingleCollectionCard';
import { WIDGET_TYPES } from '../../../../../../constants';
import {
  useGetURLFilters,
  usePrepareCollectionsCategories
} from '../../../../../../hooks';
import type {
  CasinoTypeUnion,
  IGamesCategoryWidget
} from '../../../../../../types';

import styles from './index.module.css';

export const CollectionsContainer = ({
  casinoType,
  onClose
}: {
  casinoType: CasinoTypeUnion;
  onClose: () => void;
}) => {
  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);
  const isCollections = selectedProvider === WIDGET_TYPES.COLLECTIONS;

  const mergeCategories = usePrepareCollectionsCategories(casinoType, 3);

  return (
    <>
      {mergeCategories.length && (
        <Box className={styles.collectionsWrapper}>
          {mergeCategories.map((category: IGamesCategoryWidget) => (
            <SingleCollectionCard
              key={category.id}
              category={category}
              casinoType={casinoType}
              onClose={onClose}
              selectedCategory={isCollections ? selectedCategory : undefined}
            />
          ))}
        </Box>
      )}
    </>
  );
};
