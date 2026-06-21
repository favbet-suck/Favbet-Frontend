import { isNumber } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useComponentConfig } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  SECTION_TYPES,
  useGetLobbyPageUrl,
  WIDGET_TYPES
} from '@namespace/games';
import { IS_PRERENDER } from '@namespace/helpers';
import { LOBBY_GAMES_SECTION_COUNT } from '../../../../../../constants';
import { GamesSection } from '../../../../../GamesSection';
import {
  Collections,
  ProvidersBatchCarousel,
  RealTimeWins,
  TournamentWidget
} from '../../../../../Widgets';

const withCategoryProps =
  (Component) =>
  ({
    id,
    categoryGames,
    title,
    config,
    isWithLiveRtpInfo,
    logoActive,
    isNeedSlider
  }) => {
    const lobbyPageUrl = useGetLobbyPageUrl(config.casinoType);
    const { categoriesRows = [], defaultRowsNumber } = useComponentConfig();
    const categoryConfig = categoriesRows.find(
      (category) => category.categoryName === id
    );

    const kind = categoryConfig?.rows || defaultRowsNumber;
    const maxGamesAmount = isNumber(kind)
      ? Math.max(kind * 12, LOBBY_GAMES_SECTION_COUNT) // max games amount in one row
      : LOBBY_GAMES_SECTION_COUNT;

    return (
      <Component
        games={categoryGames.slice(0, maxGamesAmount)}
        title={title}
        logo={logoActive}
        sectionName={id}
        viewAll={`${lobbyPageUrl}/${id}`}
        kind={kind}
        config={config}
        categoryName={id}
        isWithLiveRtpInfo={isWithLiveRtpInfo}
        isNeedSlider={isNeedSlider}
        isScrollToPrevGamesPositionEnabled={true}
      />
    );
  };

export const GameSectionsRenderer = ({
  sections,
  classNames = {},
  direction = 'column',
  gap = 'ms',
  config = {},
  lobbyId
}) => {
  const { isDesktop } = useDeviceStore();
  return (
    <Box flex="1" direction={direction} gap={gap} justify="center" id={lobbyId}>
      {sections.map((section, index) => {
        const { id, type, ...componentProps } = section;

        const SectionComponent = sectionMap[type]; // recursion
        if (
          !SectionComponent ||
          (IS_PRERENDER && index > (isDesktop ? 0 : 1))
        ) {
          return null;
        }

        return (
          <SectionComponent
            id={id}
            key={id}
            classNames={classNames}
            config={config}
            casinoType={config.casinoType}
            isNeedSlider={true}
            {...componentProps}
          />
        );
      })}
    </Box>
  );
};

const sectionMap = {
  [SECTION_TYPES.CATEGORY_GENERAL]: withCategoryProps(GamesSection),
  [WIDGET_TYPES.PROVIDERS]: ProvidersBatchCarousel,
  [WIDGET_TYPES.COLLECTIONS]: Collections,
  [WIDGET_TYPES.REAL_TIME_WINS]: RealTimeWins,
  [WIDGET_TYPES.TOURNAMENTS]: TournamentWidget
};

export const SectionsList = GameSectionsRenderer;
