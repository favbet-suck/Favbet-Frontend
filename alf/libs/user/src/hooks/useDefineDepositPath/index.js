import { useGeneralRoutes } from '@namespace/cms';
import { useUserStore } from '../../store';

export const useDefineDepositPath = () => {
  const { wallets: walletsPage, createWallet } = useGeneralRoutes();
  const wallets = useUserStore('wallets');

  return wallets.length === 1 && wallets[0].paymentInstrumentId === 1
    ? createWallet
    : walletsPage;
};
