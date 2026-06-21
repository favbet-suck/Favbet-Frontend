import WAValidator from 'multicoin-address-validator';
import TonWeb from 'tonweb';
import { currenciesByNetworkMap } from './constants';

export type CryptoAddressValidatorProps = {
  address: string;
  currency: string;
  network: keyof typeof currenciesByNetworkMap;
  message: string;
};

export const cryptoAddressAsyncValidator = ({
  address,
  currency,
  network,
  message
}: CryptoAddressValidatorProps) => {
  if (network === currenciesByNetworkMap.TON) {
    const isTonValid = TonWeb.utils.Address.isValid(address);

    return isTonValid || message;
  }

  const isAddressValid = WAValidator.validate(
    address,
    currenciesByNetworkMap[network] ?? currency,
    'both' // 'prod' | 'testnet' | 'both'
  );

  return isAddressValid || message;
};
