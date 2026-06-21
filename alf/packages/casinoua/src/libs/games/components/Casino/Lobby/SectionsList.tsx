import { isNumber } from 'lodash-es';
import { Box, BOX_SIZES_VALUE, BoxDirectionOptions } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  gamesPlaceholder,
  SECTION_TYPES,
  useExcludedActiveBonusGamesList,
  useGetLobbyPageUrl,
  WIDGET_TYPES
} from '@namespace/games';
import {
  IGamesCategoryPrepared,
  IGamesConfig,
  IGameWithPlaceholder,
  Widget
} from '@namespace/games/src/types';
import { IS_PRERENDER } from '@namespace/helpers';
import { LOBBY_GAMES_SECTION_COUNT } from '../../../constants';
import { GamesSection } from '../../GamesSection';
import { GamesSectionProps } from '../../GamesSection/types';
import { AnotherCasinoType } from '../../Widgets/components/AnotherCasinoType';
import Collections from '../../Widgets/components/Collections';
import { JackpotCarouselSection } from '../../Widgets/components/JackpotCarouselSection';
import { JackpotWidget } from '../../Widgets/components/JackpotWidget';
import { RealTimeWins } from '../../Widgets/components/RealTimeWins';
import { SmarticoWidget } from '../../Widgets/components/SmarticoWidget';
import TopGames from '../../Widgets/components/TopGames';
import { TournamentWidget } from '../../Widgets/components/TournamentWidget';
import {
  ICustomCategory,
  IPreparedProviderJackpot,
  ProviderJackpotContainer
} from '../types';

const withCategoryProps =
  (Component: React.ComponentType<GamesSectionProps>) =>
  ({
    id,
    categoryGames,
    instaGames,
    title,
    config,
    isWithLiveRtpInfo,
    logoActive,
    total,
    type
  }: {
    id: string;
    categoryGames: IGameWithPlaceholder[];
    instaGames: IGameWithPlaceholder[];
    title: string;
    config: IGamesConfig;
    isWithLiveRtpInfo?: boolean;
    logoActive?: string;
    total?: number;
    type?: typeof SECTION_TYPES;
  }) => {
    const { casinoType, categoriesRows = [], defaultRowsNumber } = config || {};
    const { showGamesCountersForCategoriesAndProviders = false } =
      useOtherSettings();
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
    const categoryConfig = categoriesRows.find(
      (category) => category.categoryName === id
    );
    const kind = categoryConfig?.rows || defaultRowsNumber;
    const maxGamesAmount = isNumber(kind)
      ? Math.max(kind * 12, LOBBY_GAMES_SECTION_COUNT) // max games amount in one row
      : LOBBY_GAMES_SECTION_COUNT;

    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();
    const isShowTotalGames =
      (type as unknown as keyof typeof SECTION_TYPES) ===
        SECTION_TYPES.CATEGORY_GENERAL &&
      showGamesCountersForCategoriesAndProviders &&
      total &&
      total > 0;

    return (
      <Component
        games={categoryGames.slice(0, maxGamesAmount)}
        wideGames={instaGames}
        title={title}
        logo={logoActive}
        sectionName={id}
        viewAll={`${lobbyPageUrl}/${id}`}
        excludedBonusGamesList={excludedBonusGamesList}
        kind={kind}
        config={config}
        isWithLiveRtpInfo={isWithLiveRtpInfo}
        {...(isShowTotalGames && { total })}
      />
    );
  };

const withCustomOneRowCategoryProps =
  (Component: React.ComponentType<GamesSectionProps>) =>
  ({
    id,
    categoryGames,
    title,
    config,
    isCategoryLoading,
    isViewAllEnabled,
    maxGamesAmount = LOBBY_GAMES_SECTION_COUNT,
    logoActive
  }: {
    id: string;
    categoryGames: IGameWithPlaceholder[];
    title: string;
    config: IGamesConfig;
    isCategoryLoading: boolean;
    isViewAllEnabled: boolean;
    maxGamesAmount?: number;
    logoActive?: string;
  }) => {
    const { casinoType } = config;
    const lobbyPageUrl = useGetLobbyPageUrl(casinoType);
    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

    return (
      <Component
        games={
          isCategoryLoading
            ? gamesPlaceholder
            : categoryGames.slice(0, maxGamesAmount)
        }
        title={title}
        sectionName={id}
        kind={1}
        logo={logoActive || ''}
        excludedBonusGamesList={excludedBonusGamesList}
        config={config}
        isFetching={isCategoryLoading}
        viewAll={isViewAllEnabled ? `${lobbyPageUrl}/${id}` : ''}
      />
    );
  };

type SectionProps = {
  sections: (
    | Widget
    | ICustomCategory
    | IGamesCategoryPrepared
    | IPreparedProviderJackpot
    | ProviderJackpotContainer
  )[];
  classNames?: Record<string, string>;
  direction?: BoxDirectionOptions;
  gap?: keyof typeof BOX_SIZES_VALUE;
  config: IGamesConfig;
  lobbyId?: string;
};

export const Section = ({
  sections,
  classNames = {},
  direction = 'column',
  gap = 'ms',
  config,
  lobbyId
}: SectionProps) => {
  const { isDesktop } = useDeviceStore();

  return (
    <Box flex="1" direction={direction} gap={gap} justify="center" id={lobbyId}>
      {sections.map((section, index) => {
        const {
          // @ts-expect-error: TODO: yes, sections doesn't exist in some types so what do I do. same about id ?
          sections: containerSections,
          // @ts-expect-error: same here
          id,
          type,
          ...componentProps
        } = section;

        const SectionComponent = sectionMap[type as keyof typeof sectionMap]; // recursion

        if (
          !SectionComponent ||
          (IS_PRERENDER && index > (isDesktop ? 0 : 1))
        ) {
          return null;
        }

        return (
          <SectionComponent
            key={id || `${type}-${index}`}
            sections={containerSections}
            type={type}
            id={id}
            classNames={classNames}
            config={config}
            casinoType={config.casinoType}
            {...componentProps}
          />
        );
      })}
    </Box>
  );
};

const sectionMap = {
  [SECTION_TYPES.CONTAINER]: Section,
  [SECTION_TYPES.CATEGORY_GENERAL]: withCategoryProps(GamesSection),
  [SECTION_TYPES.CATEGORY_RECOMMENDED]:
    withCustomOneRowCategoryProps(GamesSection),
  [SECTION_TYPES.CATEGORY_RECENTLY_PLAYED]:
    withCustomOneRowCategoryProps(GamesSection),
  [WIDGET_TYPES.TOP_GAMES]: TopGames,
  [WIDGET_TYPES.TOURNAMENTS]: TournamentWidget,
  [WIDGET_TYPES.ANOTHER_CASINO_TYPE]: AnotherCasinoType,
  [WIDGET_TYPES.COLLECTIONS]: Collections,
  [WIDGET_TYPES.REAL_TIME_WINS]: RealTimeWins,
  [WIDGET_TYPES.JACKPOT]: JackpotWidget,
  [WIDGET_TYPES.JACKPOT_CAROUSEL]: JackpotCarouselSection,
  [WIDGET_TYPES.SMARTICO_WIDGET]: SmarticoWidget,
  [SECTION_TYPES.CATEGORY_LIVE_RTP]: withCategoryProps(GamesSection)
} as const;

export const SectionsList = Section;
