import {
  useGamesFeed,
  useGetFeedName,
  useLoadFeedProviders,
  useProvidersData
} from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';

type ProviderData = {
  providerId?: string;
  logo?: string;
  providerLogo?: string;
  providerName?: string;
};

export const useGetProviders = ({
  casinoType
}: {
  casinoType: CasinoTypeUnion;
}) => {
  const feedName = useGetFeedName(casinoType);
  useLoadFeedProviders({ feedName, limit: 1 });
  const providersData = useProvidersData() as Record<string, ProviderData>;
  const casinoLobby = useGamesFeed(feedName);

  return Object.values(providersData || {}).map((provider) => ({
    countGames: casinoLobby.providersTotalGames?.[provider?.providerId || 0],
    id: provider?.providerId || '',
    logo: provider?.logo || '',
    providerName: provider?.providerName || ''
  }));
};
