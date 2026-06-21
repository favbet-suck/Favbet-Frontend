import { CasinoTypeUnion } from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';
import { useLoadCasinoFeed } from '../useLoadCasinoFeed';

export const useLoadCasinoCollectionData = ({
  casinoType,
  condition,
  limit
}: {
  casinoType: CasinoTypeUnion;
  condition?: boolean;
  limit?: number;
}) => {
  const { collectionFeed: feedNames } = useCasinoSettings(casinoType);

  useLoadCasinoFeed({ feedNames, condition, limit });
};
