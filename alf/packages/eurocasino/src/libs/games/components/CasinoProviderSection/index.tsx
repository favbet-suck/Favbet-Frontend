import { useEffect, useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useComponentConfig } from '@namespace/cms';
import { useGetPlatform } from '@namespace/device';
import {
  useGeneralCollectionsInfoForFiltering,
  useGetURLFilters,
  useScrollToPrevGamesPosition,
  useSingleProviderData
} from '@namespace/games';
import { WIDGET_TYPES } from '@namespace/games/src/constants';
import {
  ITournamentWidget,
  OnGameClick,
  SingleJackpotConfigType
} from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import { promotionsActions } from '@namespace/promotions';
import { useIsAddictedUser } from '@namespace/user/src/store';
import { GamesList } from '../GamesList';
import { GamesHeader } from '../GamesSection/GamesHeader';
import { TournamentWidget } from '../Widgets/components/TournamentWidget';
import { JackpotsGridItems } from './JackpotsGridItems';
import { CasinoProviderSectionProps } from './types';

import styles from './index.module.css';

export const CasinoProviderSection: React.FC<CasinoProviderSectionProps> = ({
  kind,
  games,
  config,
  isPaginationEnabled = false,
  page,
  handlePageChange,
  ...rest
}) => {
  const { casinoType, widgetsList } = config;
  const {
    jackpots = []
  }: {
    jackpots?: SingleJackpotConfigType[];
  } = useComponentConfig();
  const platform = useGetPlatform();
  const { language } = useI18n();

  const [selectedProvider, selectedCategory] = useGetURLFilters(casinoType);

  const { collectionsNameTranslationKey } =
    useGeneralCollectionsInfoForFiltering({
      casinoType,
      selectedProviderId: selectedProvider,
      selectedCategoryId: selectedCategory
    });

  const { providerName, serviceId } = useSingleProviderData(selectedProvider);

  const onGameClick: OnGameClick = (data) => {
    const game = {
      ...data,
      gamePlace: 'Provider'
    };
    logAction(LOG_ACTIONS.OPEN_CASINO_GAME, game);
  };

  const providerJackpots = useMemo(
    () => jackpots.filter((jackpot) => jackpot.providerId === serviceId),
    [jackpots, serviceId]
  );
  const providerTournamentWidget = useMemo(
    () =>
      widgetsList?.find(
        (widget) =>
          widget.type === WIDGET_TYPES.TOURNAMENTS &&
          widget.showAtProvider === selectedProvider
      ),
    [widgetsList, selectedProvider]
  ) as ITournamentWidget | undefined;
  const isAddictedUser = useIsAddictedUser();
  const { FETCH_PROMOTIONS, RESET_TOURNAMENTS_SERVICE_INFO } =
    promotionsActions;

  const gamesListId = selectedProvider ? `gamesList-${selectedProvider}` : '';

  const isRenderGridTopComponents =
    !isEmpty(providerTournamentWidget) || !isEmpty(providerJackpots);

  useScrollToPrevGamesPosition(gamesListId, isPaginationEnabled, casinoType);

  useEffect(() => {
    if (!isAddictedUser && providerTournamentWidget) {
      FETCH_PROMOTIONS({
        platform,
        language,
        promoIds: providerTournamentWidget?.tournamentId || [],
        refetch: false
      });
    }

    return () => {
      RESET_TOURNAMENTS_SERVICE_INFO();
    };
  }, []);

  return (
    <Box direction="column" className={styles.container}>
      <GamesHeader title={providerName || collectionsNameTranslationKey} />
      <GamesList
        casinoType={casinoType}
        games={games}
        onGameClick={onGameClick}
        config={config}
        kind={kind}
        key={gamesListId}
        isShowJackpotTicker={true}
        insertedGridTopComponent={
          isRenderGridTopComponents ? (
            <Box margin="0 0 m 0" direction="column" gap="m">
              {!isEmpty(providerTournamentWidget) && (
                <TournamentWidget
                  feedName={providerTournamentWidget?.feedName}
                  config={config}
                  tournamentId={providerTournamentWidget?.tournamentId}
                  delay={providerTournamentWidget?.delay}
                  category={providerTournamentWidget?.category}
                />
              )}
              {!isEmpty(providerJackpots) && (
                <JackpotsGridItems
                  jackpots={providerJackpots}
                  casinoType={casinoType}
                />
              )}
            </Box>
          ) : null
        }
        {...(isPaginationEnabled
          ? {
              page,
              onChangePage: handlePageChange,
              id: gamesListId
            }
          : {})}
        {...rest}
      />
    </Box>
  );
};
