import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AText, Box, useOnClickOutside } from '@alf/uikit';
import { Icon } from '@namespace/icons2';
import { TABS } from '../../../../constants';
import { CurrencyPopup } from './components/CurrencyPopup';
import { CurrencyTrigger } from './components/CurrencyTrigger';

import styles from './index.module.css';

export const CurrencySelect = ({
  setMethod,
  cryptoItems = [],
  fiatItems = [],
  value = null,
  onChange,
  isCrypto,
  initialTab = TABS.CRYPTO,
  title,
  type,
  isAllPaymentMethodsEmpty,
  setIsOpenCurrencyPopup
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState(initialTab);
  const [searchTerm, setSearchTerm] = useState('');
  const triggerRef = useRef(null);
  const popupRef = useRef(null);
  const containerRef = useRef(null);

  const selected = useMemo(() => {
    return (
      [...cryptoItems, ...fiatItems].find((item) => item.value === value) ||
      null
    );
  }, [value, cryptoItems, fiatItems]);

  const items = tab === TABS.CRYPTO ? cryptoItems : fiatItems;

  const filtered = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return items.filter((item) =>
      `${item.title} ${item.text}`.toLowerCase().includes(query)
    );
  }, [items, searchTerm]);

  const close = useCallback(() => {
    setIsOpen(false);
    setIsOpenCurrencyPopup(false);
  }, []);

  useOnClickOutside(close, popupRef, triggerRef);

  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
    }
  }, [isOpen, tab]);

  const onItemClick = useCallback(
    (next) => {
      onChange({ value: next.value, isCrypto: next?.isCrypto, tab });
      !next?.isCrypto && setMethod(null);
      setIsOpen(false);
      setIsOpenCurrencyPopup(false);
    },
    [onChange, tab, setMethod, setIsOpenCurrencyPopup]
  );

  const handleTabClick = useCallback((newTab) => {
    setTab(newTab);
    setSearchTerm('');
  }, []);

  useEffect(() => {
    setTab(isCrypto ? TABS.CRYPTO : TABS.FIAT);
  }, [isCrypto]);

  useOnClickOutside(close, containerRef);

  return (
    <Box className={styles.wrapper} ref={containerRef}>
      {isOpen && (
        <Box data-role="go-back-button" className={styles.goBackButtonWrapper}>
          <Box className={styles.goBackIconWrapper}>
            <Icon
              name="icons/general/nav/left"
              color="po_subheader_txt_color_1"
              size="s"
              onClick={() => {
                setIsOpen(false);
                setIsOpenCurrencyPopup(false);
              }}
            />
          </Box>
          <AText breed="B" size="xl" color="po_subheader_txt_color_1">
            {title}
          </AText>
        </Box>
      )}

      <CurrencyTrigger
        ref={triggerRef}
        selected={selected}
        isOpen={isOpen}
        onClick={() => {
          setIsOpen((prev) => !prev);
          setIsOpenCurrencyPopup((prev) => !prev);
        }}
      />
      {isOpen && (
        <CurrencyPopup
          ref={popupRef}
          tab={tab}
          type={type}
          search={searchTerm}
          filtered={filtered}
          value={value}
          onTabClick={handleTabClick}
          onSearchChange={setSearchTerm}
          onItemClick={onItemClick}
          isAllPaymentMethodsEmpty={isAllPaymentMethodsEmpty}
        />
      )}
    </Box>
  );
};
