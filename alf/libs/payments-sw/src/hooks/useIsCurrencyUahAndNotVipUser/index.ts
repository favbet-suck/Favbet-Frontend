import { useActiveWalletFields, useUserStore } from '@namespace/user/src/store';

export const useIsCurrencyUahAndNotVipUser = () => {
  const { isVipUser = false, defaultCurrency = '' } = useUserStore([
    'isVipUser',
    'defaultCurrency'
  ]);
  const { currency = '' } = useActiveWalletFields(['currency']);
  const userCurrency = (currency || defaultCurrency)?.toUpperCase();

  return !isVipUser && userCurrency === 'UAH';
};
