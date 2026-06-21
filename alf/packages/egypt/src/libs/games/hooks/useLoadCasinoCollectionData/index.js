import { useCasinoSettings, useLoadCasinoFeed } from '@namespace/games';

export const useLoadCasinoCollectionData = ({ casinoType, condition }) => {
  const { collectionFeed: feedNames } = useCasinoSettings(casinoType);

  useLoadCasinoFeed({ feedNames, condition });
};
