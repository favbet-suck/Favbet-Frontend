import { useOtherSettings } from '@namespace/cms';

type CasinoProvidersJackpotsCoefsType = Record<string, number>;

export const useGetProviderJackpotCoef = (jackpotIdentifier: string) => {
  const {
    casinoProvidersJackpotsCoefs = {}
  }: {
    casinoProvidersJackpotsCoefs?: CasinoProvidersJackpotsCoefsType;
  } = useOtherSettings();

  return casinoProvidersJackpotsCoefs[jackpotIdentifier] ?? 1;
};
