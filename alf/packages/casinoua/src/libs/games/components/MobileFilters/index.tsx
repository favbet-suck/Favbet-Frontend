import { forwardRef, useState } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  CASINO_TYPE,
  useGeneralCollectionsInfoForFiltering,
  useGetLobbyPageUrl,
  useGetURLFilters,
  useProvidersData
} from '@namespace/games';
import { CasinoTypeUnion, IGamesConfig } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '@namespace/native-app';
import { useHistory } from '@namespace/router';
import { useGetCategoriesList } from '../../hooks';
import { CollectionsPopup } from '../CollectionsPopup';
import { ProvidersPopup } from '../ProvidersPopup';
import { SearchPopup } from '../SearchPopup';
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

type FiltersProps = {
  config: IGamesConfig;
  casinoType: CasinoTypeUnion;
  sticky?: boolean;
};

const Filters = forwardRef<HTMLDivElement, FiltersProps>(
  ({ config, casinoType, sticky }, ref) => {
    const { t } = useI18n();
    const { push } = useHistory();
    const {
      showProviders = false,
      showSearch = true,
      categoryLogos = {},
      showProvidersTags = false
    } = config;
    const { visibleMobileBanner } = useNativeAppStore();
    const [popupsStatus, setPopupsStatus] = useState(initialPopupsState);
    const [selectedProviderId, selectedCategory] = useGetURLFilters(casinoType);
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
    const providersData = useProvidersData();
    const { isShowFSTextForAppDownloading = false } = useOtherSettings();
    const selectedProvider = providersData[selectedProviderId];
    const { gamesSearch } = useGeneralRoutes();
    const { gamesFilterConfig = {} } = useOtherSettings();
    const { isUseSeparateSearchPageForMobile } = gamesFilterConfig;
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
              styles.mobileButtonRewrite,
              styles.mobileSmallButton
            ]),
            contentClass: styles.mobileSmallButtonContent,
            children: <Icon name="icons/general/state/search" size="m" />
          }
        : {
            className: clsx([styles.mobileButton, styles.mobileButtonRewrite]),
            contentClass: styles.mobileButtonContent,
            intent: 'secondary',
            size: 'l',
            iconRight: <Icon name="icons/general/state/search" />,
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
            <Box className={styles.filters} gap="s">
              {showProviders && (
                <Button
                  className={clsx([
                    styles.mobileButton,
                    !selectedProvider && styles.mobileButtonRewrite
                  ])}
                  contentClass={styles.mobileButtonContent}
                  intent="tertiary"
                  size="l"
                  iconRight={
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
                  intent="secondary"
                  size="l"
                  iconRight={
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
                  onClick={() => {
                    if (isUseSeparateSearchPageForMobile) {
                      push(`${lobbyPageUrl}${gamesSearch}`);
                    } else {
                      handleOpenPopup(POPUP_TYPE.SEARCH_POPUP);
                    }
                  }}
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

        <ProvidersPopup
          isOpen={popupsStatus[POPUP_TYPE.PROVIDER_POPUP]}
          casinoType={casinoType}
          onClose={closePopup}
          showProvidersTags={showProvidersTags}
          showProviders={showProviders}
        />
        <SearchPopup
          isOpen={popupsStatus[POPUP_TYPE.SEARCH_POPUP]}
          casinoType={casinoType}
          onClose={closePopup}
          config={config}
        />
        <CollectionsPopup
          isOpen={popupsStatus[POPUP_TYPE.COLLECTIONS_POPUP]}
          casinoType={casinoType}
          onClose={closePopup}
        />
      </>
    );
  }
);

export default Filters;
