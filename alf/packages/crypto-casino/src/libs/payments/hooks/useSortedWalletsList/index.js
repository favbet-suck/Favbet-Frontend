import { useMemo } from 'react';
import { useCryptoWalletsOrder } from '@namespace/payments-sw';
import { useFiatExchange } from '@namespace/user';

export const useSortedWalletsList = ({
  items = [],
  currency,
  isChecked,
  searchTerm
}) => {
  const { convertToFiat } = useFiatExchange();
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const combinedValue = `${item.symbol} ${item.currency}`.toLowerCase();

      return (
        (!isChecked || parseFloat(item.balance) !== 0) &&
        combinedValue.includes(searchTerm.toLowerCase())
      );
    });
  }, [items, isChecked, searchTerm]);

  const standardSortedItems = useCryptoWalletsOrder(filteredItems);

  const sortedItemsWithFiat = useMemo(() => {
    return standardSortedItems
      .map((item) => {
        const balance = parseFloat(item.balance) || 0;
        const fiatBalance = convertToFiat(balance, item.currency);

        return {
          ...item,
          balance,
          fiatBalance
        };
      })
      .sort((a, b) => {
        const aIsActive = a.currency === currency;
        const bIsActive = b.currency === currency;

        if (aIsActive && !bIsActive) {
          return -1;
        }
        if (!aIsActive && bIsActive) {
          return 1;
        }

        if (a.fiatBalance > 0 && b.fiatBalance > 0) {
          return b.fiatBalance - a.fiatBalance;
        }

        if (a.fiatBalance === 0 && b.fiatBalance === 0) {
          return 0;
        }

        if (a.fiatBalance > 0 && b.fiatBalance === 0) {
          return -1;
        }
        if (a.fiatBalance === 0 && b.fiatBalance > 0) {
          return 1;
        }

        return 0;
      });
  }, [standardSortedItems, currency, convertToFiat]);

  return sortedItemsWithFiat;
};
