import {
  useActiveWalletFields,
  useCryptoWallets,
  useWalletCurrency
} from '../../store';
import { useFiatExchange } from '../useFiatExchange';

export const useGetCurrentBalance = () => {
  const { deposit } = useActiveWalletFields(['deposit']);
  const { baseBalance, bonusBalance } = useCryptoWallets();
  const walletCurrency = useWalletCurrency();
  const { convertToFiat } = useFiatExchange();

  if (!walletCurrency) {
    return deposit;
  }

  return convertToFiat(
    parseFloat(baseBalance) + parseFloat(bonusBalance),
    walletCurrency
  );
};
