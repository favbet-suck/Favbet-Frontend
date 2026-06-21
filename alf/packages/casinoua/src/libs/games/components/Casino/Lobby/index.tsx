import { memo, useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import {
  gamesPlaceholder,
  getPreparedJackpots,
  useCasinoSettings,
  useGetFeedName,
  useGetShowWagerSlotsCategory,
  useScrollToPrevGamesPosition
} from '@namespace/games';
import {
  useGetPreparedCategories,
  useLiveRtpGamesCategory,
  useRecentlyPlayedCategory,
  useRecommendedGamesCategory,
  useWagerSlotsGamesCategory
} from '@namespace/games/src/store/selectors';
import {
  ControlsType,
  IGamesCategory,
  IGamesCategoryPrepared,
  IGamesConfig
} from '@namespace/games/src/types';
import {
  LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT,
  LOBBY_RECOMMENDED_GAMES_AMOUNT
} from '../../../constants';
import { GamesSection } from '../../GamesSection';
import {
  useMergeCustomAndFeedCategories,
  useStructuredSections
} from '../hooks';
import { ICustomCategory } from '../types';
import { usePrepareWidgets } from '../usePrepareWidgets';
import { SectionsList } from './SectionsList';

type WithFetchingSkeletonProps = {
  isFetching: boolean;
  config: IGamesConfig;
  controls?: ControlsType;
  categories: IGamesCategory[];
  [key: string]: unknown;
};

const withFetchingSkeleton =
  (Component: React.ComponentType<WithFetchingSkeletonProps>) =>
  ({ isFetching, config, controls, ...props }: WithFetchingSkeletonProps) =>
    isFetching ? (
      <GamesSection
        config={config}
        title="Casino"
        games={gamesPlaceholder}
        controls={controls}
        isFetching={isFetching}
      />
    ) : (
      <Component
        controls={controls}
        isFetching={isFetching}
        config={config}
        {...props}
      />
    );

const mergeCustomAndFeedCategories = (
  customCategories: ICustomCategory[],
  feedCategories: IGamesCategoryPrepared[],
  dynamicCategories: ICustomCategory[],
  casinoDynamicCategoriesIds: { [key: string]: string } = {}
) => {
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
  categories: IGamesCategory[];
  config: IGamesConfig;
  isFetching: boolean;
};

const Lobby = memo(({ categories, config, isFetching }: LobbyProps) => {
  const {
    // showGlobalJackpot,
    showRecommendedCategory,
    showRecentlyPlayedCategory,
    positionRecentlyPlayedCategory,
    positionRecommendedCategory,
    jackpots = [],
    categoryLogos,
    // showInhouseJackpot,
    casinoType,
    widgetsList
  } = config || {};
  const feedName = useGetFeedName(casinoType);
  const preparedCategories = useGetPreparedCategories(categories);
  // const { isDesktop } = useContext(DeviceContext);
  // const isInHouseJackpotShown = showInhouseJackpot && !isDesktop;
  const { suggesterServiceEntityName } = useCasinoSettings(casinoType);
  const { isCasinoPaginationEnabled = false, casinoDynamicCategoriesIds = {} } =
    useOtherSettings();
  const lobbyId = `${casinoType}-lobby`;
  const isScrollToPrevPositionEnabled =
    isCasinoPaginationEnabled && !isFetching;
  const showWagerSlotsCategory = useGetShowWagerSlotsCategory();

  const recommendedCategory = useRecommendedGamesCategory({
    feedName,
    suggesterServiceEntityName,
    showRecommendedCategory,
    maxGamesAmount: LOBBY_RECOMMENDED_GAMES_AMOUNT,
    categoryLogos
  });
  const recentlyPlayedCategory = useRecentlyPlayedCategory({
    feedName,
    suggesterServiceEntityName,
    showRecentlyPlayedCategory,
    maxGamesAmount: LOBBY_RECENTLY_PLAYED_GAMES_AMOUNT,
    isViewAllEnabled: true,
    categoryLogos
  });
  const wagerSlotsCategory = useWagerSlotsGamesCategory(
    feedName,
    showWagerSlotsCategory
  );

  const liveRtpCategory = useLiveRtpGamesCategory(feedName);

  const actualCategories = useMemo(() => {
    const customCategories: ICustomCategory[] = [];
    const dynamicCategories: ICustomCategory[] = [];

    if (positionRecommendedCategory && recommendedCategory) {
      customCategories[positionRecommendedCategory - 1] = recommendedCategory;
    }

    if (
      positionRecentlyPlayedCategory &&
      recentlyPlayedCategory &&
      positionRecentlyPlayedCategory
    ) {
      customCategories[positionRecentlyPlayedCategory - 1] =
        recentlyPlayedCategory;
    }

    if (showWagerSlotsCategory && wagerSlotsCategory) {
      dynamicCategories.push(wagerSlotsCategory);
    }

    if (liveRtpCategory) {
      dynamicCategories.push(liveRtpCategory);
    }

    return mergeCustomAndFeedCategories(
      customCategories,
      preparedCategories,
      dynamicCategories,
      casinoDynamicCategoriesIds
    );
  }, [
    positionRecommendedCategory,
    recommendedCategory,
    positionRecentlyPlayedCategory,
    recentlyPlayedCategory,
    wagerSlotsCategory,
    showWagerSlotsCategory,
    preparedCategories,
    liveRtpCategory,
    casinoDynamicCategoriesIds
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

  const sections = useStructuredSections(actualCategories, preparedJackpots);

  const sectionsWithWidgets = useMergeCustomAndFeedCategories(
    sections,
    preparedWidgets
  );

  useScrollToPrevGamesPosition(
    lobbyId,
    isScrollToPrevPositionEnabled,
    casinoType
  );

  return (
    <SectionsList
      sections={sectionsWithWidgets}
      config={config}
      lobbyId={lobbyId}
    />
  );
});

export default withFetchingSkeleton(Lobby);
