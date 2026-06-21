import { useIsFeedDataLoaded } from '../../store/selectors';
import { CasinoTypeUnion } from '../../types';
import { useCasinoSettings } from '../useCasinoSettings';

export const useCollectionsFeedLoadingData = (casinoType: CasinoTypeUnion) => {
  const { collectionFeed: collectionsFeedName = '' } =
    useCasinoSettings(casinoType);

  const isCollectionsFeedLoaded = useIsFeedDataLoaded(collectionsFeedName);
  const isCollectionsFeedLoading = collectionsFeedName
    ? !isCollectionsFeedLoaded
    : false;

  return { isCollectionsFeedLoaded, isCollectionsFeedLoading };
};
