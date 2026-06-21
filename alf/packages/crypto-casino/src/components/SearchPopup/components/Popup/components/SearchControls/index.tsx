import { Dispatch, SetStateAction } from 'react';
import clsx from 'clsx';
import { Box, Input } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { SEARCH_POPUP_TYPE } from '../../../../constants';
import { SearchPopupType } from '../../../../types';
import { useDropDown } from '../../hooks/useDropDown';
import { useGetCategories } from '../../hooks/useGetCategories';
import { useGetProviders } from '../../hooks/useGetProviders';
import { DropDownFilters } from '../DropDownFilters';
import { DropDownSearchType } from '../DropDownSearchType';
import { FilterToggleButton } from '../FilterToggleButton';
import { MobileModalWrapper } from '../MobileModalWrapper';

import styles from './index.module.css';

type SearchControlsProps = {
  openedPopupType?: SearchPopupType;
  onSearchTypeChange: (type: SearchPopupType) => void;
  inputValue: string;
  providers: string[];
  categories: string[];
  setProviders: Dispatch<SetStateAction<string[]>>;
  setCategories: Dispatch<SetStateAction<string[]>>;
  setInputValue: Dispatch<SetStateAction<string>>;
  casinoConfig: {
    casinoType: CasinoTypeUnion;
  };
};

export const SearchControls = ({
  openedPopupType,
  onSearchTypeChange,
  inputValue,
  providers,
  categories,
  setInputValue,
  setCategories,
  setProviders,
  casinoConfig
}: SearchControlsProps) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const allCategories = useGetCategories(casinoConfig);
  const allProviders = useGetProviders(casinoConfig);

  const {
    isOpen: isTypeOpen,
    isClosing: isTypeClosing,
    toggle: toggleType,
    close: closeType,
    closeImmediate: closeTypeImmediate,
    toggleRef: typeToggleRef,
    dropdownRef: typeDropdownRef
  } = useDropDown();

  const {
    isOpen: isProvidersOpen,
    isClosing: isProvidersClosing,
    toggle: toggleProviders,
    toggleRef: providersToggleRef,
    dropdownRef: providersDropdownRef,
    close: closeProviders,
    closeImmediate: closeProvidersImmediate
  } = useDropDown();

  const {
    isOpen: isCategoriesOpen,
    isClosing: isCategoriesClosing,
    toggle: toggleCategories,
    toggleRef: categoriesToggleRef,
    dropdownRef: categoriesDropdownRef,
    close: closeCategories,
    closeImmediate: closeCategoriesImmediate
  } = useDropDown();

  const handleClearAllProviders = () => {
    setProviders([]);
  };

  const handleClearAllCategories = () => {
    setCategories([]);
  };

  const isSportsSearch =
    openedPopupType === SEARCH_POPUP_TYPE.SPORTS_SEARCH_POPUP;

  return (
    <Box
      align="center"
      className={clsx(
        styles.searchControlsContent,
        isSportsSearch && styles.sports
      )}
    >
      <FilterToggleButton
        value={
          isSportsSearch
            ? t('web.mobileNavMenu.sport')
            : t('web.mobileNavMenu.casino')
        }
        valueBreed="B"
        isActive={isTypeOpen}
        onClick={toggleType}
        toggleRef={typeToggleRef}
        className={styles.type}
      />

      <Input
        size="m"
        clearable={inputValue.length > 3}
        wrapperClassName={styles.inputWrapper}
        type="text"
        value={inputValue}
        autoFocus={true}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={t('casinoGames.searchPopup.input.placeholder')}
        iconLeft={
          <Icon
            name="icons/general/state/search"
            size="m"
            color={
              inputValue.length > 0 ? 'txt_color_1' : 'input_txt_placeholder'
            }
          />
        }
      />

      {!isSportsSearch && (
        <Box gap="s" align="center" className={styles.filtersContainer}>
          <FilterToggleButton
            label={t('casinoGames.searchPopup.providers.label')}
            value={
              providers.length > 0
                ? `+${providers.length}`
                : t('casinoGames.searchPopup.all')
            }
            isActive={isProvidersOpen}
            onClick={toggleProviders}
            toggleRef={providersToggleRef}
          />
          <FilterToggleButton
            label={t('casinoGames.searchPopup.categories.label')}
            value={
              categories.length > 0
                ? `+${categories.length}`
                : t('casinoGames.searchPopup.all')
            }
            isActive={isCategoriesOpen}
            onClick={toggleCategories}
            toggleRef={categoriesToggleRef}
          />
        </Box>
      )}

      {isTypeOpen && (
        <MobileModalWrapper
          onClose={closeType}
          onDragClose={closeTypeImmediate}
          isMobile={!isDesktop}
          isClosing={isTypeClosing}
          onAnimationEnd={closeTypeImmediate}
        >
          <DropDownSearchType
            ref={typeDropdownRef}
            openedPopupType={openedPopupType}
            onSearchTypeChange={onSearchTypeChange}
          />
        </MobileModalWrapper>
      )}
      {isCategoriesOpen && (
        <MobileModalWrapper
          onClose={closeCategories}
          onDragClose={closeCategoriesImmediate}
          isMobile={!isDesktop}
          isClosing={isCategoriesClosing}
          onAnimationEnd={closeCategoriesImmediate}
        >
          <DropDownFilters
            onApply={setCategories}
            onClearAll={handleClearAllCategories}
            ref={categoriesDropdownRef}
            label="casinoGames.searchPopup.categories.title"
            dataList={allCategories}
            selectedItems={categories}
            close={closeCategories}
            isMobile={!isDesktop}
          />
        </MobileModalWrapper>
      )}
      {isProvidersOpen && (
        <MobileModalWrapper
          onClose={closeProviders}
          onDragClose={closeProvidersImmediate}
          isMobile={!isDesktop}
          isClosing={isProvidersClosing}
          onAnimationEnd={closeProvidersImmediate}
        >
          <DropDownFilters
            onApply={setProviders}
            onClearAll={handleClearAllProviders}
            ref={providersDropdownRef}
            label="casinoGames.searchPopup.provider.title"
            isProviders={true}
            selectedItems={providers}
            dataList={allProviders}
            close={closeProviders}
            isMobile={!isDesktop}
          />
        </MobileModalWrapper>
      )}
    </Box>
  );
};
