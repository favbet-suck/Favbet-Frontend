import React, { useCallback, useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { isArray, isEmpty, keyBy, omit, pickBy, sortBy } from 'lodash-es';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { AllTypesBonusesList } from '@namespace/bonuses';
import { useConfig, useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useGetPlatform } from '@namespace/device';
import { useI18n, useLocation } from '@namespace/i18n';
import { useRouteParams } from '@namespace/router';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { useThemeComponents } from '@namespace/themes';
import { useAccountStatuses, useIsLoggedIn } from '@namespace/user/src/store';
import DefaultBonusHunterPromotions from '../../common/BonusHunterPromotions';
import { PromotionsBonusItemWrapper } from '../../common/PromotionsBonusItemWrapper';
import { PromotionsItemWrapper } from '../../common/PromotionsItemWrapper';
import { PromotionsTournamentItem } from '../../common/PromotionsTournamentItem';
import { PromotionsWidget } from '../../common/PromotionsWidget';
import {
  BONUSES_SECTION_ACTIVE,
  BONUSES_SECTION_AVAILABLE,
  DEFAULT_ACTIVE_TAG,
  DEFAULT_PROMO_TYPE,
  PROMO_TYPES
} from '../../constants';
import { usePromotionsRoutes } from '../../hooks';
import { promotionsActions, usePromotionsStore } from '../../store';
import {
  normalizePromoTabs,
  parsePromoBonusesApi,
  parsePromotionsApi
} from '../../store/normalize';
import { PromoItem } from '../../store/types';
import getValidTags from '../../utils/getValidTags';
import {
  BonusesSectionToggle,
  BonusesSkelet,
  Categories,
  PromotionsEmptyState,
  PromotionsSkelet,
  PromotionsSplitSkelet,
  Tags,
  TournamentsSkelet
} from './components';

import styles from './index.module.css';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const { FETCH_PROMOTIONS } = promotionsActions;

const promoTypeToItemComponent = {
  [PROMO_TYPES.promotion]: PromotionsItemWrapper,
  [PROMO_TYPES.tournament]: PromotionsTournamentItem,
  [PROMO_TYPES.bonus]: PromotionsBonusItemWrapper,
  [PROMO_TYPES.widget]: PromotionsWidget
} as const;

const promoTypeToSkeletonComponent = {
  [PROMO_TYPES.promotion]: PromotionsSkelet,
  [PROMO_TYPES.tournament]: TournamentsSkelet,
  [PROMO_TYPES.bonus]: BonusesSkelet,
  [PROMO_TYPES.widget]: PromotionsSkelet
} as const;

const promoTypeToContainerClass = {
  [PROMO_TYPES.promotion]: styles.promotionsContainer,
  [PROMO_TYPES.tournament]: styles.tournamentsContainer,
  [PROMO_TYPES.bonus]: styles.bonusesContainer
} as const;

type PromoSkeletonConfigType = {
  [key in keyof typeof PROMO_TYPES]?: React.ComponentType<{
    type: keyof typeof PROMO_TYPES;
  }>;
};

type PromotionsProps = {
  id: string | number;
  isNeedFullCoverEmpty: boolean;
  isNeedSplittedPromosSkeleton: boolean;
  isNeedToShowTags: boolean;
  promoSkeletonConfig: PromoSkeletonConfigType;
};

const Promotions = ({
  id,
  isNeedFullCoverEmpty = false,
  isNeedSplittedPromosSkeleton = false,
  isNeedToShowTags = true,
  promoSkeletonConfig = {}
}: PromotionsProps) => {
  const [promoItemActiveId, setPromoItemActiveId] = useState('');
  const { splitCategories = [] } = useOtherSettings();
  const isLoggedIn = useIsLoggedIn();
  const { isBonusHunter, isAddictedUser } = useAccountStatuses();
  const {
    BonusHunterPromotions = DefaultBonusHunterPromotions,
    PromotionsTournamentsLobby: PartnerPromotionsTournamentsLobby,
    PromotionsLobby: PartnerPromotionsLobby = null
  } = useThemeComponents();
  const { t } = useI18n();
  const platform = useGetPlatform();
  const { language } = useI18n();
  const { promotions, isPromosLoaded, bonuses, isPromoBonusesLoaded } =
    usePromotionsStore([
      'promotions',
      'isPromosLoaded',
      'bonuses',
      'isPromoBonusesLoaded'
    ]);
  const { promotions: promotionsPath } = useGeneralRoutes();
  const { tag: tagPath } = useRouteParams(`${promotionsPath}/:category/:tag`);
  const { pathname } = useLocation();
  const { config = {} } = useConfig(id);
  const filteredSegments = useUserSegmentsIncludes();
  const normalizedPromoTabs = useMemo(
    () => normalizePromoTabs(config),
    [config]
  );
  const logAmplitude = useLogAmplitude();

  const handleTogglePromoItem = useCallback(
    (promoId: string) => {
      const actualPromoId = promoId !== promoItemActiveId ? promoId : '';

      setPromoItemActiveId(actualPromoId);
    },
    [promoItemActiveId]
  );

  const enabledPromoTabs = useMemo(
    () => Object.keys(pickBy(normalizedPromoTabs, ({ enabled }) => enabled)),
    [normalizedPromoTabs]
  );
  const activePromoType = useMemo(
    () =>
      enabledPromoTabs.find((item) => pathname.includes(item) && item) ||
      DEFAULT_PROMO_TYPE,
    [enabledPromoTabs, pathname]
  );
  const isPromotionsPage = activePromoType === PROMO_TYPES.promotion;
  const isTournamentPage = activePromoType === PROMO_TYPES.tournament;
  const isBonusPage = activePromoType === PROMO_TYPES.bonus;
  const enabledTags = useMemo(() => {
    const categories = normalizedPromoTabs[activePromoType]?.categories;
    if (!categories) {
      return {};
    }

    return isLoggedIn ? categories : omit(categories, [BONUSES_SECTION_ACTIVE]);
  }, [activePromoType, normalizedPromoTabs, isLoggedIn]);
  const isWidget = activePromoType === PROMO_TYPES.widget;
  const activeTag = enabledTags
    ? enabledTags[tagPath]?.categoryName
    : DEFAULT_ACTIVE_TAG;

  const isDisplayBonusesSectionToggle = useMemo(
    () => normalizedPromoTabs[activePromoType]?.showAvailableActiveCategories,
    [activePromoType, normalizedPromoTabs]
  );

  const listOfSelectedPromo = useMemo(
    () =>
      normalizedPromoTabs[activePromoType]?.categories[activeTag]?.list || {},
    [activePromoType, activeTag, normalizedPromoTabs]
  );

  const enabledPromotions = useMemo(() => {
    const types = ['promotions', 'bonuses', 'tournaments'] as const;
    const promoIds = [];

    for (const type of types) {
      const list =
        normalizedPromoTabs[type]?.categories?.all?.list ||
        normalizedPromoTabs[type]?.list;
      if (list) {
        const ids = isArray(list)
          ? list.map((item: PromoItem) => item.itemId)
          : Object.keys(list);
        promoIds.push(...ids);
      }
    }

    return promoIds;
  }, [normalizedPromoTabs]);

  const parsedPromos = useMemo(
    () =>
      parsePromotionsApi(
        promotions,
        activePromoType,
        filteredSegments,
        listOfSelectedPromo
      ),
    [activePromoType, filteredSegments, listOfSelectedPromo, promotions]
  );

  const parsedBonuses = useMemo(
    () => parsePromoBonusesApi(bonuses, filteredSegments, listOfSelectedPromo),
    [bonuses, filteredSegments, listOfSelectedPromo]
  );

  const activeItems = isBonusPage ? parsedBonuses : parsedPromos;
  const activePromotions = Object.keys(listOfSelectedPromo)
    .map((promoId) => keyBy(activeItems, 'promoId')[promoId] || false)
    .filter(Boolean);

  const sortedPromotions = isBonusPage
    ? sortBy(activePromotions, [
        (bonus) => (bonus.isBonusFinished ? 1 : 0),
        (bonus) => (bonus.isBonusActive ? 1 : 0)
      ])
    : activePromotions;

  const validTags = enabledTags
    ? getValidTags(
        enabledTags,
        normalizedPromoTabs,
        activeItems,
        activePromoType,
        filteredSegments
      )
    : [];
  const isShowTags = Object.keys(validTags).length > 1 && isNeedToShowTags;

  const PromotionItemComponent =
    promoTypeToItemComponent[
      activePromoType as keyof typeof promoTypeToItemComponent
    ];
  const PromotionSkeletonComponent =
    promoSkeletonConfig?.[activePromoType as keyof typeof PROMO_TYPES] ||
    promoTypeToSkeletonComponent[
      activePromoType as keyof typeof promoTypeToSkeletonComponent
    ];

  usePromotionsRoutes({
    enabledPromoTabs,
    enabledTags,
    validTags,
    isDisplayBonusesSectionToggle
  });

  useEffect(() => {
    if (isPromosLoaded && activePromoType && activeTag) {
      logAmplitude({
        actionName: LOG_ACTIONS.PROMOS_CATEGORY_OPEN,
        attributes: { section_name: activePromoType, category_name: activeTag }
      });
    }
  }, [activePromoType, activeTag, logAmplitude, isPromosLoaded]);

  useEffect(() => {
    if (isUsePlex) {
      FETCH_PROMOTIONS({
        platform,
        language,
        promoIds: enabledPromotions || [],
        refetch: true
      });
    }
  }, [enabledPromotions, language, platform]);

  if (isBonusHunter || isAddictedUser) {
    return (
      <BonusHunterPromotions
        activePromoType={activePromoType}
        enabledTypes={enabledPromoTabs}
      />
    );
  }

  if (!isPromosLoaded || (!isPromoBonusesLoaded && isBonusPage)) {
    return isNeedSplittedPromosSkeleton &&
      activePromoType === PROMO_TYPES.promotion &&
      splitCategories.length > 0 ? (
      <PromotionsSplitSkelet />
    ) : (
      <PromotionSkeletonComponent
        type={activePromoType as keyof typeof PROMO_TYPES}
      />
    );
  }

  if (
    enabledPromoTabs.length === 0 ||
    !pathname.includes(promotionsPath) ||
    !PromotionItemComponent
  ) {
    return null;
  }

  if (
    !activePromoType ||
    (isNeedFullCoverEmpty && (isEmpty(activePromotions) || isEmpty(validTags)))
  ) {
    return (
      <PromotionsEmptyState
        activePromoType={activePromoType}
        promotionTabs={normalizedPromoTabs}
        withPlayButton={isTournamentPage}
        enabledTypes={enabledPromoTabs} // needs for partner component
      />
    );
  }

  if (isTournamentPage && PartnerPromotionsTournamentsLobby) {
    return (
      <PartnerPromotionsTournamentsLobby
        activePromotions={activePromotions}
        enabledTypes={enabledPromoTabs}
      />
    );
  }

  if (isPromotionsPage && PartnerPromotionsLobby) {
    return (
      <PartnerPromotionsLobby
        activePromotions={activePromotions}
        enabledTypes={enabledPromoTabs}
        splitCategories={splitCategories}
      />
    );
  }

  return (
    <Box
      direction="column"
      className={styles.wrapper}
      data-role="promotions-wrapper"
    >
      <Box
        className={styles.filtersContainer}
        data-role="promotions-filter-container"
      >
        {enabledPromoTabs.length >= 2 && (
          <Categories
            enabledPromoTabs={enabledPromoTabs}
            normalizedPromoTabs={normalizedPromoTabs}
            activeCategory={activePromoType}
          />
        )}
        {isDisplayBonusesSectionToggle && isLoggedIn ? (
          <div
            className={clsx([
              !(enabledPromoTabs.length >= 2) && styles.bonusSectionToggle
            ])}
          >
            <BonusesSectionToggle normalizedPromoTabs={normalizedPromoTabs} />
          </div>
        ) : (
          isShowTags && (
            <Tags
              validTags={validTags}
              activeTag={activeTag}
              activePromoType={activePromoType}
            />
          )
        )}
      </Box>
      {isDisplayBonusesSectionToggle &&
        tagPath === BONUSES_SECTION_ACTIVE &&
        !isWidget && (
          <AllTypesBonusesList
            CustomEmptyState={() => (
              <PromotionsEmptyState
                activePromoType={activePromoType}
                promotionTabs={normalizedPromoTabs}
                title={t('web.bonuses.active.placeholder')}
              />
            )}
            amplitudeEntryPoint="promotions_bonuses_active"
            className={styles.bonusesListWrapper}
          />
        )}
      {!isWidget &&
        !(
          isDisplayBonusesSectionToggle && tagPath === BONUSES_SECTION_ACTIVE
        ) && (
          <>
            {isEmpty(activePromotions) || isEmpty(validTags) ? (
              <PromotionsEmptyState
                activePromoType={activePromoType}
                promotionTabs={normalizedPromoTabs}
                withPlayButton={isTournamentPage}
                title={
                  tagPath === BONUSES_SECTION_AVAILABLE &&
                  activePromoType === PROMO_TYPES.bonus
                    ? t('web.bonuses.available.placeholder')
                    : ''
                }
              />
            ) : (
              <Box
                data-role="promotions-list-of-promos"
                align="center"
                className={
                  promoTypeToContainerClass[
                    activePromoType as keyof typeof promoTypeToContainerClass
                  ]
                }
              >
                {sortedPromotions.map((promo, index) => (
                  <PromotionItemComponent
                    promo={promo}
                    key={promo.promoId}
                    tagPath={tagPath}
                    index={index + 1}
                    promoItemActiveId={promoItemActiveId}
                    togglePromoItem={handleTogglePromoItem}
                    activeTag={activeTag}
                  />
                ))}
              </Box>
            )}
          </>
        )}
      {isWidget ? <PromotionsWidget /> : null}
    </Box>
  );
};

export default Promotions;
