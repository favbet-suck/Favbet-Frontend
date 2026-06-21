import { useEffect } from 'react';
import { AText, Box } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  OPTIMOVE_EVENTS,
  useLogOptimove
} from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { EmptyList } from '../../common/EmptyList';
import { ListItem } from '../../common/ListItem';
import { SearchInput } from '../../common/SearchInput';

import styles from './index.module.css';

export const FiatCurrencyList = ({
  activeTab,
  currency,
  items = [],
  searchTerm,
  setSearchTerm,
  onClose,
  isOpen
}) => {
  const { t } = useI18n();
  const logOptimove = useLogOptimove();

  const filteredItems = items.filter((item) => {
    const combinedValue =
      `${item.symbol} ${item.name} ${item.currency}`.toLowerCase();
    return combinedValue.includes(searchTerm.toLowerCase());
  });

  const handleChange = (newValue, prevValue) => {
    logOptimove(OPTIMOVE_EVENTS.GAMING_CURRENCY_SELECT, {
      new_currency: newValue,
      old_currency: prevValue
    });

    logAction(LOG_ACTIONS.GAMING_CURRENCY_SELECT, {
      new_currency: newValue,
      old_currency: prevValue
    });
  };

  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);

  return (
    <>
      <Box align="center">
        <SearchInput t={t} value={searchTerm} onChange={setSearchTerm} />
      </Box>
      <Box direction="column" className={styles.list}>
        {filteredItems.length === 0 ? (
          <EmptyList activeTab={activeTab} />
        ) : (
          filteredItems.map((item) => (
            <ListItem
              key={item.symbol}
              item={item}
              currency={currency}
              activeTab={activeTab}
              onClose={onClose}
              onChange={handleChange}
            />
          ))
        )}
      </Box>
      <Box className={styles.walletInfo} gap="s">
        <Box>
          <Icon name="icons/general/alert/info" />
        </Box>
        <AText
          color="txt_color_3"
          breed="R"
          size="xs"
          className={styles.description}
        >
          {t('web.wallet_selector.disclaimer')}
        </AText>
      </Box>
    </>
  );
};
