type GetGamesListIdArgs = {
  selectedProvider: string;
  selectedCategory: string;
  isSelectedProviderIsCollections: boolean;
  isSelectedProviderIsJackpot: boolean;
};

export const getGamesListId = ({
  selectedCategory,
  selectedProvider,
  isSelectedProviderIsCollections,
  isSelectedProviderIsJackpot
}: GetGamesListIdArgs) => {
  if (!selectedProvider) {
    return '';
  }
  if (isSelectedProviderIsCollections) {
    return `gamesList-${selectedCategory}`;
  }
  if (isSelectedProviderIsJackpot) {
    return `gamesList-${selectedCategory}`;
  }
  return `gamesList-${selectedProvider}`;
};
