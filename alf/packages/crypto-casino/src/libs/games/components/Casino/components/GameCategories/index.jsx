import { memo } from 'react';
import {
  orderCasinoSections,
  useGetPreparedCategories
} from '@namespace/games';
import { SectionsList } from './components/SectionsList';

export const GameCategories = memo(
  ({ config = {}, categories = [], sortingPositions }) => {
    const { casinoType, categoryId } = config;

    const preparedCategories = useGetPreparedCategories(categories);

    const elementId = `${casinoType}-${categoryId}`;

    const orderedSections = orderCasinoSections({
      categories: preparedCategories,
      positions: sortingPositions
    });

    return (
      <SectionsList
        sections={orderedSections}
        config={config}
        lobbyId={elementId}
        gap={null}
      />
    );
  }
);
