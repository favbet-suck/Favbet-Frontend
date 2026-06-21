import { Box } from '@alf/uikit';
import {
  useBettingCurrency,
  useWalletCurrency
} from '@namespace/user/src/store';
import { TABS } from '../../constants';
import { FiatCurrencyList } from './components/FiatCurrencyList';
import { WalletsList } from './components/WalletsList';

import styles from './index.module.css';

export const PopupContent = ({
  activeTab,
  items = [],
  searchTerm,
  setSearchTerm,
  isChecked,
  setIsChecked,
  onClose,
  isOpen
}) => {
  const bettingCurrency = useBettingCurrency();
  const walletCurrency = useWalletCurrency();

  return (
    <Box className={styles.popupWrapper} direction="column">
      {activeTab === TABS.WALLETS ? (
        <WalletsList
          activeTab={activeTab}
          currency={walletCurrency}
          items={items}
          isChecked={isChecked}
          setIsChecked={setIsChecked}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onClose={onClose}
          isOpen={isOpen}
        />
      ) : (
        <FiatCurrencyList
          items={items}
          activeTab={activeTab}
          currency={bettingCurrency}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onClose={onClose}
          isOpen={isOpen}
        />
      )}
    </Box>
  );
};
