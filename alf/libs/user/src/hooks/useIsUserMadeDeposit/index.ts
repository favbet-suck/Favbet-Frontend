import { CRYPTO_WALLET_TYPE } from '../../constants';
import { useUserStore } from '../../store';

export const useIsUserMadeDeposit = () => {
  const { countOfSuccessfulDeposits, wallets } = useUserStore([
    'countOfSuccessfulDeposits',
    'wallets'
  ]);

  const filteredWallets = wallets?.filter(
    (wallet) => wallet.accountName !== CRYPTO_WALLET_TYPE.PRE_WAGER_BONUS
  );

  return countOfSuccessfulDeposits > 0 || filteredWallets.length > 0;
};
