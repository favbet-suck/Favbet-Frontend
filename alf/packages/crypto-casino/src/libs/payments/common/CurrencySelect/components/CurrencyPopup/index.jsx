import clsx from 'clsx';
import { AText, Box, Input } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { CurrencyListItem } from './components/CurrencyListItem';
import { EmptyList } from './components/EmptyList';

import styles from './index.module.css';

export const CurrencyPopup = ({
  isOpen,
  containerRef,
  onClose,
  selectCurrency,
  currency,
  currencies,
  isCrypto,
  handleDisplayPopup,
  searchTerm,
  setSearchTerm,
  customScreenPopupClass
}) => {
  const { t } = useI18n();

  return (
    <Box
      data-role="currency-popup-wrapper"
      ref={containerRef}
      className={clsx(
        styles.fullScreenPopup,
        isOpen && styles.open,
        customScreenPopupClass
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <Box className={styles.popupWrapper} direction="column">
        <Box
          onClick={handleDisplayPopup}
          className={styles.backTitle}
          gap="s"
          padding="s m"
        >
          <Icon
            name="icons/general/nav/left"
            color="po_subheader_txt_color_1"
            size="m"
            className={styles.backIcon}
          />
          <AText breed="B" size="xl" color="txt_color_1">
            {t(`popup.header.backTitle.${isCrypto ? 'crypto' : 'fiat'}`)}
          </AText>
        </Box>
        <Input
          type="text"
          name="currencySearchInput"
          className={styles.searchInput}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t(
            'web.deposits.input.amount_in_fiat.search.placeholder'
          )}
          iconLeft={
            <Icon
              name="icons/general/state/search"
              size="m"
              color="input_txt_placeholder"
            />
          }
          value={searchTerm}
          maxLength={50}
          min={0}
          size="s"
          autoComplete="nope"
        />
        <Box direction="column" className={styles.list}>
          {currencies.length === 0 ? (
            <EmptyList />
          ) : (
            currencies.map((item) => (
              <CurrencyListItem
                key={item.currency || item.currencyCode}
                item={item}
                onClose={onClose}
                selectCurrency={selectCurrency}
                currency={currency}
                isCrypto={isCrypto}
              />
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
};
