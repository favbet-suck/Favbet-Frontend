import { currenciesByNetworkMap } from './constants';

export const cryptoAddressValidator = (
  currency: string,
  network: keyof typeof currenciesByNetworkMap,
  message: string
) => {
  return {
    validate: async (address = '') => {
      const { cryptoAddressAsyncValidator } = await import('./asyncValidator');

      return cryptoAddressAsyncValidator({
        address,
        currency,
        network,
        message
      });
    }
  };
};
