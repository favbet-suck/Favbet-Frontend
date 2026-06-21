import clsx from 'clsx';
import { Box, BOX_SIZES_VALUE, type BoxDirectionOptions } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { IS_PRERENDER } from '@namespace/helpers';
import GamesSection from '../../../common/GamesSection';
import { GamesSectionCarousel } from '../../../common/GamesSection/GamesSectionCarousel';
import type {
  GamesSectionCarouselProps,
  GamesSectionProps
} from '../../../common/GamesSection/types';
import { AnotherCasinoType } from '../../../common/Widgets/AnotherCasinoType';
import { CollectionsWidget } from '../../../common/Widgets/Collections';
import { RealTimeWins } from '../../../common/Widgets/RealTimeWins';
import { TournamentWidget } from '../../../common/Widgets/Tournament';
import {
  LOBBY_GAMES_SECTION_COUNT,
  SECTION_TYPES,
  WIDGET_TYPES
} from '../../../constants';
import { useGetCasinoLobbyConfigs, useGetLobbyPageUrl } from '../../../hooks';
import { useExcludedActiveBonusGamesList } from '../../../store';
import type {
  IGamesCategoryPrepared,
  IGamesConfig,
  IGameWithPlaceholder,
  Widget
} from '../../../types';
import { gamesPlaceholder } from '../../../utils';
import { JackpotInHouseMobile } from '../../Jackpot';
import { JackpotCarouselSection } from '../JackpotCarouselSection';
import { useLobbyGamesRowsConfig } from '../useLobbyGamesRowsConfig';
import type {
  ICustomCategory,
  IPreparedProviderJackpot,
  ProviderJackpotContainer
} from './types';

import styles from './index.module.css';

const withCategoryProps =
  (Component: React.ComponentType<GamesSectionProps>) =>
  ({
    id,
    categoryGames,
    instaGames,
    title,
    config,
    total,
    ...props
  }: {
    id: string;
    categoryGames: IGameWithPlaceholder[];
    instaGames?: IGameWithPlaceholder[];
    title: string;
    config: IGamesConfig;
    total?: number;
  }) => {
    const lobbyPageUrl = useGetLobbyPageUrl(config.casinoType);
    const { preparedKind, slicedGames, areCustomGamesSizesOnLobby } =
      useLobbyGamesRowsConfig({
        id,
        categoryGames
      });

    const { excludedBonusGamesList } = useExcludedActiveBonusGamesList();

    const onViewAllClick = () => {
      logAction(LOG_ACTIONS.CASINO_VIEW_ALL, {
        casinoType: config?.casinoType,
        sectionName: id
      });
    };

    return (
      <Component
        games={slicedGames}
        instaGames={instaGames}
        title={title}
        sectionName={id}
        viewAll={`${lobbyPageUrl}/${id}`}
        total={total}
        excludedBonusGamesList={excludedBonusGamesList}
        kind={preparedKind}
        config={config}
        onViewAllClick={onViewAllClick}
        areCustomGamesSizes={areCustomGamesSizesOnLobby}
        {...props}
      />
    );
  };

const withCarouselCategoryProps =
  (Component: React.ComponentType<GamesSectionCarouselProps>) =>
  ({
    id,
    categoryGames,
    title,
    config,
    isCategoryLoading,
    isViewAllEnabled,
    maxGamesAmount = LOBBY_GAMES_SECTION_COUNT,
    ...props
  }: {
    id: string;
    categoryGames: IGameWithPlaceholder[];
    title: string;
    config: IGamesConfig;
    isCategoryLoading: boolean;
    isViewAllEnabled: boolean;
    maxGamesAmount?: number;
  }) => {
    const lobbyPageUrl = useGetLobbyPageUrl(config.casinoType);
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
        config={config}
        excludedBonusGamesList={excludedBonusGamesList}
        isFetching={isCategoryLoading}
        viewAll={isViewAllEnabled ? `${lobbyPageUrl}/${id}` : ''}
        {...props}
      />
    );
  };

type SectionProps = {
  sections: ((
    | Widget
    | ICustomCategory
    | IGamesCategoryPrepared
    | IPreparedProviderJackpot
    | ProviderJackpotContainer
  ) & { total?: number })[];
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
  const { isDesktopHorizontalScroll, areGamesCardsMinimised } =
    useGetCasinoLobbyConfigs();

  const { shouldDisplayCategoriesCounter } = useOtherSettings();

  return (
    <Box
      flex="1"
      direction={direction}
      gap={gap}
      justify="center"
      id={lobbyId}
      className={clsx([lobbyId && styles.lobbyContainer])}
      data-role={lobbyId}
    >
      {sections.map((section, index: number) => {
        const {
          // @ts-expect-error: TODO: yes, sections doesn't exist in some types so what do I do. same about id ?
          sections: containerSections,
          // @ts-expect-error: same here
          id,
          type,
          total,
          ...componentProps
        } = section;
        const SectionComponent = sectionMap[type as keyof typeof sectionMap]; // recursion

        const isTotalForGamesDisplayed =
          shouldDisplayCategoriesCounter &&
          type === SECTION_TYPES.CATEGORY_GENERAL &&
          id !== 'wager' &&
          total &&
          total > 0;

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
            id={id}
            classNames={classNames}
            config={config}
            casinoType={config.casinoType}
            isDesktopHorizontalScroll={isDesktopHorizontalScroll}
            areGamesCardsMinimised={areGamesCardsMinimised}
            {...(isTotalForGamesDisplayed && { total })}
            {...componentProps}
          />
        );
      })}
    </Box>
  );
};

const sectionMap = {
  [SECTION_TYPES.CONTAINER]: Section,
  [SECTION_TYPES.JACKPOT_CONTAINER]: Section,
  [SECTION_TYPES.CATEGORY_GENERAL]: withCategoryProps(GamesSection),
  [SECTION_TYPES.CATEGORY_RECOMMENDED]:
    withCarouselCategoryProps(GamesSectionCarousel),
  [SECTION_TYPES.JACKPOT_IN_HOUSE_MOBILE]: JackpotInHouseMobile,
  [SECTION_TYPES.CATEGORY_RECENTLY_PLAYED]:
    withCarouselCategoryProps(GamesSectionCarousel),
  [SECTION_TYPES.CATEGORY_LIVE_RTP]:
    withCarouselCategoryProps(GamesSectionCarousel),
  [SECTION_TYPES.JACKPOT_CAROUSEL]: JackpotCarouselSection,
  [WIDGET_TYPES.ANOTHER_CASINO_TYPE]: AnotherCasinoType,
  [WIDGET_TYPES.REAL_TIME_WINS]: RealTimeWins,
  [WIDGET_TYPES.COLLECTIONS]: CollectionsWidget,
  [WIDGET_TYPES.TOURNAMENTS]: TournamentWidget
} as const;

export const SectionsList = Section;
