import { useMatchPath } from '@namespace/router';
import { CasinoTypeUnion } from '../../types';
import { useGetLobbyPageUrl } from '../useGetLobbyPageUrl';

export const useGetURLFilters = (
  casinoType: CasinoTypeUnion,
  catchAll = false
): [string, string] => {
  const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
  const paths = [
    `${lobbyPageUrl}/:provider`,
    `${lobbyPageUrl}/:provider/:category`
  ];
  const { provider: selectedProvider, category: selectedCategory } =
    useMatchPath(paths, { catchAll });
  let category = selectedCategory;
  let provider =
    !selectedProvider || selectedProvider === 'lobby' ? '' : selectedProvider;
  if (selectedProvider && !selectedCategory) {
    category = selectedProvider;
    provider = '';
  }
  if (selectedCategory === 'all') {
    category = '';
  }

  return [provider, category];
};
