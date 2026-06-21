export const getProviderJackpotIdentifier = (
  providerId: string,
  jackpotCode?: string
) => {
  return jackpotCode ? `${providerId}_${jackpotCode}` : providerId;
};
