import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, Input } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useDebounce } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { IconFromCms } from '@namespace/navigation-menu';

import styles from './index.module.css';

type Item = {
  id: string;
  label?: string;
  logo: string;
  countGames?: number;
  providerName?: string;
};

type DropDownFiltersProps = {
  ref?: React.Ref<HTMLDivElement>;
  label?: string;
  isProviders?: boolean;
  onApply: Dispatch<SetStateAction<string[]>>;
  onClearAll: () => void;
  dataList: Item[];
  selectedItems: string[];
  close: () => void;
  isMobile: boolean;
};

const MAX_SELECTED_ITEMS = 4;

const DEBOUNCE_INPUT_TIME = 500;

export const DropDownFilters = ({
  ref,
  onApply,
  dataList,
  selectedItems,
  onClearAll,
  label,
  isProviders,
  close,
  isMobile
}: DropDownFiltersProps) => {
  const { t } = useI18n();
  const [newSelectedItems, setNewSelectedItems] = useState<string[]>(
    selectedItems || []
  );
  const [input, setInput] = useState('');
  const debouncedInput = useDebounce(input, DEBOUNCE_INPUT_TIME);

  const onSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const isMaxSelected = newSelectedItems.length >= MAX_SELECTED_ITEMS;

  const handleChangeSelectedItems = (itemId: string) => {
    setNewSelectedItems((prevState) => {
      if (prevState.includes(itemId)) {
        return prevState.filter(
          (currentCategory) => currentCategory !== itemId
        );
      }

      if (prevState.length >= MAX_SELECTED_ITEMS) {
        return prevState;
      }

      return [...prevState, itemId];
    });
  };

  const handleClearAll = () => {
    if (selectedItems.length > 0) {
      onClearAll();
    }
    if (newSelectedItems.length > 0) {
      setNewSelectedItems([]);
    }
  };

  const handleApply = () => {
    onApply(newSelectedItems);
    close();
  };

  const isActiveSearch = isProviders && debouncedInput.length > 2;

  const filteredList = useMemo(() => {
    if (isActiveSearch) {
      return dataList?.filter((item) =>
        item.providerName?.toLowerCase().includes(debouncedInput.toLowerCase())
      );
    }

    return dataList;
  }, [isActiveSearch, dataList, debouncedInput]);

  useEffect(() => {
    if (isActiveSearch) {
      logAction(LOG_ACTIONS.CASINO_GAME_PROVIDER_SEARCH, {
        results_count: filteredList?.length || 0,
        value: debouncedInput,
        search_query: debouncedInput
      });
    }
  }, [debouncedInput]);

  const hasResults = Boolean(filteredList?.length);

  const shouldRenderButtons =
    (!isMobile || newSelectedItems.length > 0) && hasResults;

  const shouldRenderLabel = label && (isMobile || !isProviders);

  const renderItem = ({ label: title, logo, id, countGames }: Item) => {
    const isActive = newSelectedItems.includes(id);
    const isDisabled = !isActive && isMaxSelected;

    return (
      <Box
        align="center"
        key={id}
        onClick={isDisabled ? () => {} : () => handleChangeSelectedItems(id)}
        className={clsx(
          styles.item,
          isActive && styles.active,
          isProviders && styles.providers,
          isDisabled && styles.disabled
        )}
      >
        <Box align="center" gap="s">
          <div
            className={clsx(styles.imgIcon, isProviders && styles.providers)}
          >
            <IconFromCms
              icon={logo}
              alt={isProviders ? 'provider-icon' : 'category-icon'}
            />
          </div>
          {title && (
            <AText
              breed="B"
              size="m"
              color={isActive ? 'accent_color_2' : 'txt_color_1'}
            >
              {title}
            </AText>
          )}
        </Box>
        {isActive && (
          <Icon
            name="icons/general/state/checked-checkbox"
            size="s"
            className={clsx(styles.topRightBadge, styles.checkIcon)}
          />
        )}
        {!isActive && countGames && (
          <AText size="s" color="txt_color_2" className={styles.topRightBadge}>
            {countGames}
          </AText>
        )}
      </Box>
    );
  };

  return (
    <Box
      className={clsx(styles.dropdown, isProviders && styles.providers)}
      gap="m"
      ref={ref}
    >
      {shouldRenderLabel && (
        <Box
          className={styles.header}
          {...(isMobile && {
            onClick: close
          })}
        >
          {isMobile && (
            <Icon
              name="icons/general/nav/left"
              size="s"
              color="btn_primary_txt_color_2"
            />
          )}
          <AText className={styles.labelText}>{t(label)}</AText>
        </Box>
      )}
      {isProviders && (
        <Input
          size="m"
          clearable={input.length > 0}
          type="text"
          value={input}
          onChange={onSearchChange}
          placeholder={t('casinoGames.searchPopup.findprovider.placeholder')}
          iconLeft={
            <Icon
              name="icons/general/state/search"
              size="s"
              color={input.length > 0 ? 'txt_color_1' : 'input_txt_placeholder'}
            />
          }
        />
      )}
      <Box className={styles.itemsContainer}>
        {hasResults ? (
          filteredList.map(renderItem)
        ) : (
          <Box className={styles.emptyState}>
            <AText color="txt_color_3" size="m" align="center">
              {t('casinoGames.searchPopup.noProvidersFound')}
            </AText>
          </Box>
        )}
      </Box>
      {shouldRenderButtons && (
        <Box direction="column" className={styles.buttonsContainer}>
          <Box gap="s">
            <AText color="txt_color_2">
              {t('casinoGames.searchPopup.selected')}:
            </AText>
            <AText color="txt_color_2" breed="B">
              {newSelectedItems.length}
            </AText>
          </Box>
          <Box gap="s">
            <Button
              size="l"
              onClick={handleClearAll}
              className={styles.secondary}
            >
              {t('casinoGames.searchPopup.clearAll')}
            </Button>
            <Button size="l" onClick={handleApply} className={styles.primary}>
              {t('casinoGames.searchPopup.apply')}
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};
