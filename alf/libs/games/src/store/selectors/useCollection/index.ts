import { find, get } from 'lodash-es';
import { useCategories } from '../useCategories';

export const useCollection = (
  collectionsId: string,
  collectionFeedName: string,
  returnedKey?: string // optional parameter. Returns the value from the found collection
) => {
  const collectionsCategories = useCategories(collectionFeedName);
  const item = find(collectionsCategories, { id: collectionsId });

  return returnedKey ? get(item, returnedKey, '') : item;
};
