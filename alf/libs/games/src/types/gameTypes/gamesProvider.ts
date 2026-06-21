export interface IGamesProvider {
  enabled?: boolean;
  providerName: string;
  providerId: string;
  serviceId: string;
  providerLogo?: string;
  providerColoredLogo?: string;
  userSegments?: Array<string>;
  tag?: string;
}

export interface IGamesProviderNormalised extends IGamesProvider {
  id: string;
  gamesIds?: string[];
}

export type GamesProvidersType = Record<string, IGamesProvider>;

export type ProviderListTypeUnion = 'casino' | 'live' | 'instant';
