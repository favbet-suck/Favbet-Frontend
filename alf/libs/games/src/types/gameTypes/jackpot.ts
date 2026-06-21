export type JackpotNormalizedGameType = {
  gameId: string;
  gameName: string;
  providerId: string;
  hasDemoSupport: boolean;
  providerName: string;
};

export type JackpotNormalizedGamesType = Record<
  string,
  JackpotNormalizedGameType
>;
