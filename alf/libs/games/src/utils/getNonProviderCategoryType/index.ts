export const getNonProviderCategoryType = ({
  isCollections,
  isJackpotCategory
}: {
  isCollections?: boolean;
  isJackpotCategory?: boolean;
}) => {
  if (isCollections) {
    return 'collection';
  }
  if (isJackpotCategory) {
    return 'jackpot';
  }
  return undefined;
};
