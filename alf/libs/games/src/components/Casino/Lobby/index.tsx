import { memo, useEffect, useMemo } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import GamesSection from '../../../common/GamesSection';
import { useHandleRandomGamePicker } from '../../../common/RandomGamePicker/useHandleRandomGamePicker';
import {
  REAL_TIME_WINS_CAROUSEL_ID,
  ROWS_WITH_GAMES,
  SECTION_TYPES,
  WIDGET_TYPES
} from '../../../constants';
import {
  useCasinoSettings,
  useGetCasinoLobbyConfigs,
  useGetFeedName,
  useGetShowWagerSlotsCategory,
  useIsScrollToPrevPositionEnabled,
  useScrollToPrevGamesPosition
} from '../../../hooks';
import {
  useDynamicRecommendedCategory,
  useGetPreparedCategories,
  useLiveRtpGamesCategory,
  useRecentlyPlayedCategory,
  useRecommendedGamesCategory,
  useWagerSlotsGamesCategory
} from '../../../store';
import type {
  IGamesCategory,
  IGamesCategoryPrepared,
  IGamesConfig
} from '../../../types';
import {
  gamesPlaceholder,
  gamesPlaceholderDoubled,
  getPreparedJackpots
} from '../../../utils';
import { useMergeCategoriesAndWidgets } from '../useMergeCategoriesAndWidgets';
import { usePrepareWidgets } from '../usePrepareWidgets';
import { useStructuredSections } from '../useStructuredSections';
import { SectionsList } from './SectionsList';
import { ICustomCategory } from './types';

import styles from './index.module.css';

const inHouseJackpotSection = {
  type: SECTION_TYPES.JACKPOT_IN_HOUSE_MOBILE,
  id: 'inHouseJackpotSection',
  classNames: { bannerWrapper: styles.inHouseJackpotWrapperCasino }
};

const withFetchingSkeleton =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (Component: React.ComponentType<any>) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ({ isFetching, config, ...props }: any) => {
      const { areGamesCardsMinimised } = useGetCasinoLobbyConfigs();

      return isFetching ? (
        <GamesSection
          config={config}
          title="Casino"
          viewAll={null}
          games={
            areGamesCardsMinimised ? gamesPlaceholderDoubled : gamesPlaceholder
          }
          isFetching={isFetching}
          kind={ROWS_WITH_GAMES.ALL_FETCHING_SKELETONS}
          areGamesCardsMinimised={areGamesCardsMinimised}
        />
      ) : (
        <Component {...props} isFetching={isFetching} config={config} />
      );
    };

const mergeCustomAndFeedCategories = ({
  customCategories,
  feedCategories,
  dynamicCategories,
  casinoDynamicCategoriesIds
}: {
  customCategories: ICustomCategory[];
  feedCategories: IGamesCategoryPrepared[];
  dynamicCategories: ICustomCategory[];
  casinoDynamicCategoriesIds: { [key: string]: string };
}) => {
  const feedCategoriesCopy: (IGamesCategoryPrepared | ICustomCategory)[] = [
    ...feedCategories
  ];
  const { liveRtp: liveRtpCategoryId } = casinoDynamicCategoriesIds;

  // insert custom categories (recommended / recently)
  // like [custom1, <empty>, custom2], [feedCat1, feedCat2, ...] => [custom1, feedCat1, custom2, feedCat2, ...]
  customCategories.forEach((customCategory, index) => {
    feedCategoriesCopy.splice(index, 0, customCategory);
  });

  // find and fill dynamic categories (wagerSlots for now)
  dynamicCategories.forEach((dynamicCategory) => {
    const feedDynamicCategoryIndex = feedCategoriesCopy.findIndex(
      (category) => category?.id === dynamicCategory?.id
    );

    if (feedDynamicCategoryIndex) {
      feedCategoriesCopy[feedDynamicCategoryIndex] = dynamicCategory;
    }
  });

  // remove live rtp category from feed if it's not in dynamic categories
  // FYI: such logic applies only for live rtp dynamic category for now
  if (!dynamicCategories.find((dC) => dC?.id === liveRtpCategoryId)) {
    const feedLiveRtpCategoryIndex = feedCategoriesCopy.findIndex(
      (category) => category?.id === liveRtpCategoryId
    );
    if (feedLiveRtpCategoryIndex > -1) {
      feedCategoriesCopy.splice(feedLiveRtpCategoryIndex, 1);
    }
  }

  return feedCategoriesCopy.filter(Boolean);
};

type LobbyProps = {
  categories: Array<{ id: string }>;
  config?: IGamesConfig;
  isFetching: boolean;
};
const Lobby = memo(({ categories, config, isFetching }: LobbyProps) => {
  const {
    showRecommendedCategory,
    showRecentlyPlayedCategory,
    positionRecentlyPlayedCategory,
    positionRecommendedCategory,
    jackpots = [],
    showInhouseJackpot,
    casinoType = 'casino',
    widgetsList = []
  } = config ?? {};
  const feedName = useGetFeedName(casinoType);
  const preparedCategories = useGetPreparedCategories(
    categories as unknown as IGamesCategory[]
  );
  const { isDesktop } = useDeviceStore();
  const isInHouseJackpotShown = showInhouseJackpot && !isDesktop;
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const { areGamesCardsMinimised } = useGetCasinoLobbyConfigs();

  const {
    isCasinoPaginationEnabled = false,
    casinoDynamicCategoriesIds = {},
    dynamicRecommendedCategory: dynamicRecommendedCategoryConfig = {}
  } = useOtherSettings() as {
    isCasinoPaginationEnabled?: boolean;
    casinoDynamicCategoriesIds?: Record<string, string>;
    dynamicRecommendedCategory?: Record<
      string,
      {
        suggesterServiceEntityName?: string;
        showDynamicRecommendedCategory?: boolean;
        positionDynamicRecommendedCategory?: number;
      }
    >;
  };

  const {
    suggesterServiceEntityName: dynamicRecommendedCategoryEntityName,
    showDynamicRecommendedCategory = false,
    positionDynamicRecommendedCategory
  } = dynamicRecommendedCategoryConfig?.[casinoType] || {};

  const lobbyId = `${casinoType}-lobby`;

  const showWagerSlotsCategory = useGetShowWagerSlotsCategory();
  const logAmplitude = useLogAmplitude();

  const recommendedCategory = useRecommendedGamesCategory({
    feedName,
    suggesterServiceEntityName,
    showRecommendedCategory
  });
  const recentlyPlayedCategory = useRecentlyPlayedCategory({
    feedName,
    suggesterServiceEntityName,
    showRecentlyPlayedCategory
  });
  const wagerSlotsCategory = useWagerSlotsGamesCategory(
    feedName,
    Boolean(showWagerSlotsCategory)
  );
  const liveRtpCategory = useLiveRtpGamesCategory(feedName);

  const dynamicRecommendedCategory = useDynamicRecommendedCategory({
    feedName,
    suggesterServiceEntityName: dynamicRecommendedCategoryEntityName || '',
    showDynamicRecommendedCategory
  });

  const isScrollToPrevPositionEnabledInitial =
    isCasinoPaginationEnabled && !isFetching;

  const isScrollToPrevPositionEnabled = useIsScrollToPrevPositionEnabled({
    isScrollToPrevPositionEnabledInitial,
    showRecentlyPlayedCategory,
    showRecommendedCategory,
    suggesterServiceEntityName
  });

  const { RandomGamePickerNode } = useHandleRandomGamePicker({
    casinoType,
    withAutoOpen: true
  });
  const actualCategories = useMemo(() => {
    const customCategories: ICustomCategory[] = [];
    const dynamicCategories: ICustomCategory[] = [];

    if (positionRecommendedCategory && recommendedCategory) {
      customCategories[positionRecommendedCategory - 1] = recommendedCategory;
    }

    if (positionRecentlyPlayedCategory && recentlyPlayedCategory) {
      customCategories[positionRecentlyPlayedCategory - 1] =
        recentlyPlayedCategory;
    }

    if (positionDynamicRecommendedCategory && dynamicRecommendedCategory) {
      customCategories[positionDynamicRecommendedCategory - 1] =
        dynamicRecommendedCategory;
    }

    if (showWagerSlotsCategory && wagerSlotsCategory) {
      dynamicCategories.push(wagerSlotsCategory);
    }

    if (liveRtpCategory) {
      dynamicCategories.push(liveRtpCategory);
    }

    return mergeCustomAndFeedCategories({
      customCategories,
      feedCategories: preparedCategories,
      dynamicCategories,
      casinoDynamicCategoriesIds
    });
  }, [
    positionRecommendedCategory,
    recommendedCategory,
    positionRecentlyPlayedCategory,
    recentlyPlayedCategory,
    wagerSlotsCategory,
    showWagerSlotsCategory,
    preparedCategories,
    liveRtpCategory,
    casinoDynamicCategoriesIds,
    dynamicRecommendedCategory,
    positionDynamicRecommendedCategory
  ]);

  const preparedJackpots = useMemo(
    () => getPreparedJackpots(jackpots),
    [jackpots]
  );

  const dataForWidgets = useMemo(
    () => ({
      preparedJackpots
    }),
    [preparedJackpots]
  );

  const preparedWidgets = usePrepareWidgets(widgetsList, dataForWidgets);

  const mergedCategoriesAndWidgets = useMergeCategoriesAndWidgets(
    actualCategories as unknown as import('../../../types').IGamesCategoryPrepared[],
    preparedWidgets
  );

  const sections = useStructuredSections(
    mergedCategoriesAndWidgets,
    isInHouseJackpotShown ? inHouseJackpotSection : false
  );

  useEffect(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.CASINO_CATEGORY_OPEN,
      attributes: { category_name: 'all' },
      isMatchPath: true
    });
  }, [logAmplitude]);

  const additionalGamesListIds = useMemo(() => {
    const arrOfListIds: string[] = [];
    sections.forEach((section) => {
      const sectionLike = section as { type?: string };
      if (sectionLike?.type === WIDGET_TYPES.REAL_TIME_WINS) {
        arrOfListIds.push(REAL_TIME_WINS_CAROUSEL_ID);
      }
    });
    return arrOfListIds;
  }, [sections]);

  useScrollToPrevGamesPosition(
    lobbyId,
    isScrollToPrevPositionEnabled,
    casinoType,
    additionalGamesListIds
  );

  return (
    <>
      {RandomGamePickerNode}
      <SectionsList
        // @ts-expect-error todo: fix types
        sections={sections}
        config={config as IGamesConfig}
        lobbyId={lobbyId}
        gap={areGamesCardsMinimised ? 'm' : 'ms'}
      />
    </>
  );
});

const LobbyWithSkeleton = withFetchingSkeleton(Lobby) as React.FC<
  LobbyProps & { config: IGamesConfig }
>;
export default LobbyWithSkeleton;
