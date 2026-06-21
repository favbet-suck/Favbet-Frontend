import { useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useCryptoWallets } from '@namespace/user/src/store';
import { useSortCurrenciesByWalletsSettings } from '../../../../../../libs/payments/hooks/useSortCurrenciesByWalletsSettings';
import { PopupContent } from './components/PopupContent';
import { TABS } from './constants';

import styles from './index.module.css';

const CurrencyPopup = ({ isOpen, containerRef, onClose }) => {
  const [activeTab, setActiveTab] = useState(TABS.WALLETS);
  const [isChecked, setIsChecked] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { crypto = {} } = useOtherSettings();
  const { fiatCurrencies = [] } = crypto;

  const { t } = useI18n();

  const { realUserWallets = [] } = useCryptoWallets();
  const sortedWallets = useSortCurrenciesByWalletsSettings(realUserWallets);

  const popupData = {
    wallets: sortedWallets,
    fiatCurrencies
  };

  const handleTabClick = useCallback((tab) => {
    setActiveTab(tab);
    setSearchTerm('');
  }, []);

  useEffect(() => {
    if (!isOpen) {
      handleTabClick(TABS.WALLETS);
    }
  }, [isOpen, handleTabClick]);

  return (
    <Box
      data-role="currency-popup-wrapper"
      ref={containerRef}
      className={clsx(styles.fullScreenPopup, { [styles.open]: isOpen })}
      direction="column"
      onClick={(e) => e.stopPropagation()}
    >
      <Box className={styles.tabsWrapper} direction="row" justify="center">
        <Box
          onClick={() => handleTabClick(TABS.WALLETS)}
          className={styles.tab}
        >
          <AText
            breed="R"
            size="m"
            color={
              activeTab === TABS.WALLETS ? 'po_txt_color_1' : 'po_txt_color_3'
            }
          >
            {t('web.wallet_selector.header.wallet')}
          </AText>
          <Box
            className={clsx([activeTab === TABS.WALLETS && styles.activeTab])}
          />
        </Box>
        <Box onClick={() => handleTabClick(TABS.FIAT)} className={styles.tab}>
          <AText
            breed="R"
            size="m"
            color={
              activeTab === TABS.FIAT ? 'po_txt_color_1' : 'po_txt_color_3'
            }
          >
            {t('web.wallet_selector.header.fiat_currency')}
          </AText>
          <Box
            className={clsx([activeTab === TABS.FIAT && styles.activeTab])}
          />
        </Box>
      </Box>
      <PopupContent
        activeTab={activeTab}
        isChecked={isChecked}
        setIsChecked={setIsChecked}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        items={popupData?.[activeTab] ?? []}
        onClose={onClose}
        isOpen={isOpen}
      />
    </Box>
  );
};

export default CurrencyPopup;
