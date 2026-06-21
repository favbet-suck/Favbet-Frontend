import { post } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';

export const setUserCryptoWallets = ({ currency }) => {
  return post(apiRoutes.setUserCryptoWallets, {
    wallet_currency: currency
  });
};

export const setUserFiatWallets = ({ currency }) => {
  return post(apiRoutes.setUserCryptoWallets, {
    betting_currency: currency
  });
};
