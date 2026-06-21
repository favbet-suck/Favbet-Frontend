// TODO: remove this after testing
import { useOtherSettings } from '@namespace/cms/src/storeSettings';

export const useTestWalletFilter = ({ userId }) => {
  const { paymentTestData = {} } = useOtherSettings();
  const { paymentUsersTester = [], TEST_CURRENCY = [] } = paymentTestData || {};

  const isAllUsersTest = paymentUsersTester?.includes('all');
  const isUserInPaymentTesters =
    isAllUsersTest || paymentUsersTester?.includes(String(userId));

  const filterTestWallets = (wallets) => {
    if (isUserInPaymentTesters) {
      return wallets;
    }
    return wallets.filter((wallet) => !TEST_CURRENCY.includes(wallet.currency));
  };

  return {
    filterTestWallets,
    isUserInPaymentTesters
  };
};
