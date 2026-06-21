import React, { useMemo } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import { CATEGORY_SLOTS_COLLECTIONS, WIDGET_TYPES } from '../../constants';
import {
  useGeneralCollectionsInfoForFiltering,
  useGeneralJackpotCategoryInfoForFiltering,
  useGetProviderTagsConfig,
  useGetURLFilters,
  useScrollToPrevGamesPosition
} from '../../hooks';
import { useSingleProviderData } from '../../store';
import { OnGameClick } from '../../types';
import {
  getGamesListId,
  getNonProviderCategoryType,
  getProviderJackpotIdentifier
} from '../../utils';
import { CasinoBreadCrumbs } from '../CasinoBreadCrumbs';
import GamesList from '../GamesList';
import GamesSectionHeader from '../GamesSectionHeader';
import ProviderImage from '../ProviderImage';
import ProviderTag from '../ProviderTag';
import { ProviderJackpotBanner } from './ProviderJackpotBanner';
import { ICasinoProviderSectionProps } from './types';

import styles from './index.module.css';

const getAdditionalLogActionAttributes = ({
  isCollections,
  isJackpotCategory,
  selectedCategory
}: {
  isCollections?: boolean;
  isJackpotCategory?: boolean;
  selectedCategory: string;
}) => {
  if (isCollections) {
    return {
      category_name: 'slots_collections',
      collection_name: selectedCategory
    };
  }
  if (isJackpotCategory) {
    return {
      category_name: selectedCategory
    };
  }
  return undefined;
};

const CasinoProviderSection: React.FC<ICasinoProviderSectionProps> = ({
  kind,
  games,
  config,
  isPaginationEnabled = false,
  excludedBonusGamesList,
  page,
  handlePageChange,
  collectionName,
  ...rest
}) => {
  const {
    showProvidersTags
  }: {
    showProvidersTags?: boolean;
  } = useComponentConfig();
  const {
    showProviderJackpotBannerOnJackpotPage = false
  }: { showProviderJackpotBannerOnJackpotPage?: boolean } = useOtherSettings();
  const { casinoType, jackpots } = config;

  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);

  const {
    isCollections,
    collectionsNameTranslationKey,
    isSelectedProviderIsCollections
  } = useGeneralCollectionsInfoForFiltering({
    casinoType,
    selectedProviderId: selectedProvider,
    selectedCategoryId: selectedCategory
  });

  const {
    isJackpotCategory,
    jackpotCategoryTitle,
    isSelectedProviderIsJackpot,
    jackpotLogo
  } = useGeneralJackpotCategoryInfoForFiltering({
    selectedProviderId: selectedProvider,
    selectedCategoryId: selectedCategory
  });

  const nonProviderCategoryType = getNonProviderCategoryType({
    isCollections,
    isJackpotCategory
  });

  const nonProviderCategoryToTitleMap = {
    collection: collectionsNameTranslationKey,
    jackpot: jackpotCategoryTitle
  };

  const { providerColoredLogo, providerLogo, providerName, tag } =
    useSingleProviderData(selectedProvider);

  const onGameClick: OnGameClick = (data) => {
    const game = {
      ...data,
      gamePlace: 'Provider',
      ...(selectedProvider === WIDGET_TYPES.COLLECTIONS &&
        !data?.isDemo && {
          casinoCategory: CATEGORY_SLOTS_COLLECTIONS,
          collectionName
        })
    };
    logAction(LOG_ACTIONS.OPEN_CASINO_GAME, game);
  };

  const gamesListId = getGamesListId({
    selectedCategory,
    selectedProvider,
    isSelectedProviderIsCollections,
    isSelectedProviderIsJackpot
  });

  useScrollToPrevGamesPosition(gamesListId, isPaginationEnabled, casinoType);

  const tagsConfig = useGetProviderTagsConfig();

  const breadCrumbLabel = useMemo(() => {
    if (isCollections) {
      return collectionsNameTranslationKey || '';
    }
    if (isJackpotCategory) {
      return jackpotCategoryTitle;
    }
    return providerName;
  }, [
    isCollections,
    isJackpotCategory,
    providerName,
    collectionsNameTranslationKey,
    jackpotCategoryTitle
  ]);

  return (
    <Box
      direction="column"
      className={clsx([
        styles.container,
        nonProviderCategoryType && styles.nonProviderContainer
      ])}
      data-role="games-list-wrapper"
    >
      {!nonProviderCategoryType && (
        <Box className={styles.providerImageContainer}>
          {showProvidersTags && (
            <ProviderTag tag={tag} tagsConfig={tagsConfig} />
          )}
          <ProviderImage
            key={providerColoredLogo}
            providerName={providerName}
            providerColoredLogo={providerColoredLogo}
            providerLogo={providerLogo}
            classNames={{
              providerLogoClassName: styles.providerImage,
              labelClassName: styles.providerLabel
            }}
          />
        </Box>
      )}
      {nonProviderCategoryType && (
        <GamesSectionHeader
          title={nonProviderCategoryToTitleMap[nonProviderCategoryType]}
        />
      )}
      {isJackpotCategory && showProviderJackpotBannerOnJackpotPage && (
        <ProviderJackpotBanner
          jackpotLogo={jackpotLogo}
          jackpotCategoryId={selectedCategory}
          jackpotIdentifiersWithBanner={jackpots
            ?.filter((jackpot) => jackpot.showJackpotWidget)
            .map(
              (jackpot) =>
                getProviderJackpotIdentifier(
                  jackpot.providerId,
                  jackpot.jackpotCode
                ) || ''
            )}
        />
      )}
      <GamesList
        casinoType={casinoType}
        games={games}
        onGameClick={onGameClick}
        config={config}
        kind={kind}
        excludedBonusGamesList={excludedBonusGamesList}
        key={gamesListId}
        {...(isPaginationEnabled
          ? {
              page,
              onChangePage: handlePageChange,
              id: gamesListId
            }
          : {})}
        {...rest}
        additionalLogActionAttributes={getAdditionalLogActionAttributes({
          isCollections,
          isJackpotCategory,
          selectedCategory
        })}
      />
      <CasinoBreadCrumbs
        casinoType={casinoType}
        customCrumbs={[
          {
            label: breadCrumbLabel
          }
        ]}
      />
    </Box>
  );
};

export default CasinoProviderSection;
