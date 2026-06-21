import { forwardRef, useState } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  CASINO_TYPE,
  CollectionsModal,
  ProvidersSearchModal,
  useGeneralCollectionsInfoForFiltering,
  useGetLobbyPageUrl,
  useGetURLFilters,
  useProvidersData
} from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '@namespace/native-app';
import { useHistory } from '@namespace/router';
import { useGetCategoriesList } from '../../../hooks';
import { MobileFiltersProps } from '../types';
import { CategoriesSlider } from './CategoriesSlider';

import styles from './index.module.css';

const POPUP_TYPE = {
  SEARCH_POPUP: 'SEARCH_POPUP',
  PROVIDER_POPUP: 'PROVIDER_POPUP',
  COLLECTIONS_POPUP: 'COLLECTIONS_POPUP'
} as const;

const initialPopupsState = {
  [POPUP_TYPE.SEARCH_POPUP]: false,
  [POPUP_TYPE.PROVIDER_POPUP]: false,
  [POPUP_TYPE.COLLECTIONS_POPUP]: false
};

const Filters = forwardRef<HTMLDivElement, MobileFiltersProps>(
  ({ config, casinoType, sticky, providersIds }, ref) => {
    const { t } = useI18n();

    const { push } = useHistory();
    const {
      showProviders = false,
      showSearch = true,
      categoryLogos = {},
      showProvidersTags
    } = config;
    const { visibleMobileBanner } = useNativeAppStore();
    const [popupsStatus, setPopupsStatus] = useState(initialPopupsState);
    const [selectedProviderId, selectedCategory] = useGetURLFilters(casinoType);
    const { gamesSearch } = useGeneralRoutes();

    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
    const providersData = useProvidersData();
    const { isShowFSTextForAppDownloading = false } = useOtherSettings();
    const selectedProvider = providersData[selectedProviderId];

    const handleSearchClick = () => {
      push(`${lobbyPageUrl}${gamesSearch}`);
    };

    // TODO: This const can be removed after the CMS adds the field to Games Services (CMS-5182)
    const isShowCollection = CASINO_TYPE.CASINO === casinoType;

    const {
      isCollections,
      collectionsNameTranslationKey,
      isCollectionsFeedEmpty
    } = useGeneralCollectionsInfoForFiltering({
      casinoType,
      selectedProviderId,
      selectedCategoryId: selectedCategory
    });

    const providerButtonTitle = selectedProvider
      ? selectedProvider.providerName
      : t('casinoGames.provider.button.title');

    const stickyDoubleHeader = isShowFSTextForAppDownloading
      ? styles.stickyDoubleHeaderExtraSpace
      : styles.stickyDoubleHeader;

    const collectionsButtonTitle = isCollections
      ? t(collectionsNameTranslationKey || '')
      : t('casinoGames.collections.search.title');

    const searchButtonProps =
      isShowCollection && !isCollectionsFeedEmpty
        ? {
            className: clsx([
              styles.mobileButton,
              styles.mobileSmallButton,
              styles.mobileSearchButton
            ]),
            contentClass: styles.mobileSmallButtonContent,
            children: <Icon name="icons/general/state/search" size="m" />
          }
        : {
            className: clsx([styles.mobileButton, styles.mobileSearchButton]),
            contentClass: styles.mobileButtonContent,
            intent: 'secondary',
            size: 'l',
            iconLeft: <Icon name="icons/general/state/search" />,
            customIconSize: 'm',
            children: t('casinoGames.search.button.title')
          };

    const { categories: allCategories, handleCategorySelect } =
      useGetCategoriesList({ ...config, casinoType });

    const handleOpenPopup = (popupName: keyof typeof POPUP_TYPE) => {
      setPopupsStatus((prevPopups) => ({
        ...prevPopups,
        [popupName]: !prevPopups[popupName]
      }));
    };

    const onCrossIconClick = () => {
      push(lobbyPageUrl);
    };

    const closePopup = () => {
      setPopupsStatus(initialPopupsState);
    };

    return (
      <>
        <Box direction="column" className={`${styles.filterWrapper}`} ref={ref}>
          <Box
            direction="column"
            className={clsx([
              sticky ? styles.mobileSticky : '',
              sticky && visibleMobileBanner && stickyDoubleHeader
            ])}
          >
            <Box className={styles.filters} gap="xs">
              {showProviders && (
                <Button
                  className={clsx([
                    styles.mobileButton,
                    !selectedProvider && styles.mobileButtonRewrite
                  ])}
                  contentClass={styles.mobileButtonContent}
                  intent="tertiary"
                  size="l"
                  iconLeft={
                    selectedProvider ? (
                      <Icon
                        onClick={(e) => {
                          e.stopPropagation();
                          onCrossIconClick();
                        }}
                        name="icons/general/action/close"
                      />
                    ) : (
                      <Icon name="icons/nav_menu/provider" />
                    )
                  }
                  customIconSize="m"
                  data-role="c-providerFilterButton"
                  onClick={() => {
                    handleOpenPopup(POPUP_TYPE.PROVIDER_POPUP);
                  }}
                >
                  {providerButtonTitle}
                </Button>
              )}
              {isShowCollection && !isCollectionsFeedEmpty && (
                <Button
                  className={clsx([
                    styles.mobileButton,
                    !isCollections && styles.mobileButtonRewrite
                  ])}
                  contentClass={styles.mobileButtonContent}
                  intent="tertiary"
                  size="l"
                  iconLeft={
                    isCollections ? (
                      <Icon
                        onClick={(e) => {
                          e.stopPropagation();
                          onCrossIconClick();
                        }}
                        name="icons/general/action/close"
                      />
                    ) : (
                      <Icon name="icons/general/collections" />
                    )
                  }
                  customIconSize="m"
                  data-role="c-searchOpenButton"
                  onClick={() => {
                    handleOpenPopup(POPUP_TYPE.COLLECTIONS_POPUP);
                  }}
                >
                  {collectionsButtonTitle}
                </Button>
              )}

              {showSearch && (
                // @ts-expect-error TODO: don't understand the issue
                <Button
                  data-role="c-searchOpenButton"
                  onClick={handleSearchClick}
                  {...searchButtonProps}
                />
              )}
            </Box>

            <Box className={styles.categoriesSliderWrapper}>
              <CategoriesSlider
                data-role="casino-categories"
                onChange={handleCategorySelect}
                items={allCategories}
                isCollections={isCollections}
                // @ts-expect-error TODO: improove config schemas
                defaultItemLogo={categoryLogos.default}
              />
            </Box>
          </Box>
        </Box>

        {showProviders && popupsStatus[POPUP_TYPE.PROVIDER_POPUP] && (
          <ProvidersSearchModal
            selectedProvider={selectedProviderId}
            providersIds={
              providersIds && providersIds.length
                ? providersIds
                : Object.keys(providersData)
            }
            casinoType={casinoType}
            onToggle={closePopup}
            showProvidersTags={showProvidersTags}
            onClose={closePopup}
          />
        )}
        {popupsStatus[POPUP_TYPE.COLLECTIONS_POPUP] && (
          <CollectionsModal onClose={closePopup} casinoType={casinoType} />
        )}
      </>
    );
  }
);

export default Filters;
