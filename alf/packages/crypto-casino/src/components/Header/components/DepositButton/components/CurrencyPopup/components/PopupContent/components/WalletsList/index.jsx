import { useEffect, useRef } from 'react';
import { Box } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  OPTIMOVE_EVENTS,
  useLogOptimove
} from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { useSortedWalletsList } from '../../../../../../../../../../libs/payments/hooks/useSortedWalletsList';
import { EmptyList } from '../../common/EmptyList';
import { FilterSwitcher } from '../../common/FilterSwitcher';
import { ListItem } from '../../common/ListItem';
import { SearchInput } from '../../common/SearchInput';

import styles from './index.module.css';

export const WalletsList = ({
  activeTab,
  isChecked,
  setIsChecked,
  currency,
  items = [],
  onClose,
  searchTerm,
  setSearchTerm,
  isOpen
}) => {
  const { t } = useI18n();
  const logOptimove = useLogOptimove();
  const listRef = useRef(null);
  const sortedItems = useSortedWalletsList({
    items,
    currency,
    isChecked,
    searchTerm
  });

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = 0;
    }
  }, [searchTerm, isOpen]);

  const handleChange = (newValue, prevValue) => {
    logOptimove(OPTIMOVE_EVENTS.WALLET_CURRENCY_SELECT, {
      new_currency: newValue,
      old_currency: prevValue
    });

    logAction(LOG_ACTIONS.WALLET_CURRENCY_SELECT, {
      new_currency: newValue,
      old_currency: prevValue
    });
  };

  return (
    <>
      <Box align="center" gap="s">
        <SearchInput t={t} value={searchTerm} onChange={setSearchTerm} />
      </Box>
      <Box direction="column" className={styles.list} ref={listRef}>
        {sortedItems.length === 0 ? (
          <EmptyList activeTab={activeTab} />
        ) : (
          sortedItems.map((item) => (
            <ListItem
              key={item.currency}
              item={item}
              currency={currency}
              activeTab={activeTab}
              onClose={onClose}
              onChange={handleChange}
            />
          ))
        )}
      </Box>
      <FilterSwitcher isChecked={isChecked} onChange={setIsChecked} />
    </>
  );
};
