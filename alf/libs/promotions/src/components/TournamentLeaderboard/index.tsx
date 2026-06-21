import { forwardRef, Fragment, useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { isEmpty, noop } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { useIsLoggedIn, useUserStore } from '@namespace/user/src/store';
import { TournamentTakePartButton } from '../../common/TournamentTakePartButton';
import { TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT } from '../../constants';
import { useSubscribeToTournamentLeaderboard } from '../../hooks';
import {
  useGetTournamentServiceTournamentInfo,
  usePromotionsStore
} from '../../store';
import { PromotionType } from '../../store/types';
import { useTournamentsLeaderboardsStore } from '../../tournamentsLeaderboardsStore';
import { getLeaderboardPlaceToPrizeMap } from './utils/getLeaderboardPlaceToPrizeMap';
import { LeaderboardGridRow } from './LeaderboardGridRow';

import styles from './index.module.css';

type TournamentLeaderboardProps = {
  promo: PromotionType;
  promoLink: string;
  className?: string;
  onLeaderboardVisibleChange: (isLeaderboardHidden: boolean) => void;
};

export const TournamentLeaderboard = forwardRef<
  HTMLDivElement,
  TournamentLeaderboardProps
>(
  (
    {
      promo,
      promoLink,
      className,
      onLeaderboardVisibleChange = noop
    }: TournamentLeaderboardProps,
    ref
  ) => {
    const { tournamentsLeaderboards } = useTournamentsLeaderboardsStore([
      'tournamentsLeaderboards'
    ]);
    const isTournamentsLoaded = usePromotionsStore('isTournamentsLoaded');
    const userId = useUserStore('id');
    const { t } = useI18n();
    const isLoggedIn = useIsLoggedIn();
    const {
      tournamentId,
      promoId,
      leaderboardPrizes = [],
      periodEnd,
      showTakePart
    } = promo;
    const currentDate = new Date();
    const periodEndDate = new Date(periodEnd);
    const isTournamentFinished = periodEndDate <= currentDate;
    const tournamentServiceTournamentInfo =
      useGetTournamentServiceTournamentInfo(Number(tournamentId));
    const { participant } = tournamentServiceTournamentInfo?.user || {};
    const {
      leaderboard = [],
      qualificationProgress,
      qualified
    } = (tournamentId && tournamentsLeaderboards[tournamentId]) || {};

    const placeToPrizeMap = useMemo(
      () => getLeaderboardPlaceToPrizeMap(leaderboardPrizes),
      [leaderboardPrizes]
    );
    // TODO: somehow reuse isTakePartButtonShown / isQualificationProgressShown logic from tournament card
    const isTakePartButtonShown =
      showTakePart &&
      !isTournamentFinished &&
      (!isLoggedIn || (isLoggedIn && !participant && isTournamentsLoaded));
    const isQualificationProgressShown = participant && !qualified;

    const leaderboardRows = useMemo(
      () =>
        leaderboard.map((leaderboardItem) => ({
          ...leaderboardItem,
          prize: placeToPrizeMap[leaderboardItem.place]
        })),
      [leaderboard, placeToPrizeMap]
    );
    const isLeaderboardHidden =
      isEmpty(leaderboardRows) && !isQualificationProgressShown;

    useEffect(() => {
      onLeaderboardVisibleChange(!isLeaderboardHidden);
    }, [isLeaderboardHidden, onLeaderboardVisibleChange]);

    useSubscribeToTournamentLeaderboard({
      tournamentId: Number(tournamentId),
      isTournamentFinished
    });

    if (isLeaderboardHidden) {
      return null;
    }

    return (
      <Box
        className={clsx([styles.wrapper, className])}
        direction="column"
        ref={ref}
        data-role="leaderboard-wrapper"
      >
        <Box
          className={styles.sectionTitleWrapper}
          align="center"
          data-role="promotion-item-title"
        >
          <AText
            className={styles.sectionTitle}
            breed="BU"
            color="txt_color_1"
            data-role="leaderboard-title"
          >
            {t(`web.tournaments.leaderboard.title`)}
          </AText>
        </Box>
        <Box
          className={styles.sectionContent}
          justify="center"
          align="center"
          direction="column"
          data-role="leaderboard-content-wrapper"
        >
          <Box
            className={styles.leaderboard}
            direction="column"
            justify="center"
            data-role="leaderboard-content"
          >
            <Box
              className={styles.leaderboardHeader}
              data-role="leaderboard-header"
            >
              <Box
                align="center"
                justify="center"
                data-role="leaderboard-header-place-wrapper"
              >
                <AText
                  className={styles.leaderboardHeaderItemText}
                  breed="BU"
                  data-role="leaderboard-header-place"
                >
                  {t('web.tournaments.leaderboard.place')}
                </AText>
              </Box>
              <Box
                align="center"
                justify="center"
                data-role="leaderboard-header-user-wrapper"
              >
                <AText
                  className={styles.leaderboardHeaderItemText}
                  breed="BU"
                  data-role="leaderboard-header-user"
                >
                  {t('web.tournaments.leaderboard.user')}
                </AText>
              </Box>
              <Box
                align="center"
                justify="center"
                data-role="leaderboard-header-points-wrapper"
              >
                <AText
                  className={styles.leaderboardHeaderItemText}
                  breed="BU"
                  data-role="leaderboard-header-points"
                >
                  {t('web.tournaments.leaderboard.points')}
                </AText>
              </Box>
              <Box
                align="center"
                justify="center"
                data-role="leaderboard-header-prize-wrapper"
              >
                <AText
                  className={styles.leaderboardHeaderItemText}
                  breed="BU"
                  data-role="leaderboard-header-prize"
                >
                  {t('web.tournaments.leaderboard.prize')}
                </AText>
              </Box>
            </Box>
            <Box
              className={styles.leaderboardGrid}
              data-role="leaderboard-grid"
            >
              {leaderboardRows.map((leaderboardRow, index) => {
                const isUserPlace = leaderboardRow.userId === userId;
                return (
                  <Fragment key={`user-${leaderboardRow.userId}-info`}>
                    {index === TOURNAMENT_LEADERBOARD_TOP_PLAYERS_LIMIT && (
                      <Box
                        className={styles.leaderboardHr}
                        data-role="leaderboard-separator"
                      />
                    )}

                    <LeaderboardGridRow
                      {...leaderboardRow}
                      isUserPlace={isUserPlace}
                    />
                  </Fragment>
                );
              })}
              {isQualificationProgressShown && (
                <>
                  {!isEmpty(leaderboardRows) && (
                    <Box
                      className={styles.leaderboardHr}
                      data-role="leaderboard-separator"
                    />
                  )}
                  <Box
                    padding="s 0 s 0"
                    direction="column"
                    align="center"
                    className={styles.qualificationProgressWrapper}
                    data-role="leaderboard-qualification-progress-wrapper"
                  >
                    <Box
                      align="center"
                      data-role="leaderboard-qualification-wrapper"
                    >
                      <Box
                        padding="0 s 0 0"
                        data-role="leaderboard-qualification-content"
                      >
                        <AText
                          breed="BU"
                          size="xl"
                          color="txt_color_7"
                          data-role="leaderboard-qualification-label"
                        >
                          {t('web.tournaments.leaderboard.qualification')}
                          <>:</>
                        </AText>
                      </Box>
                      <AText
                        breed="BU"
                        size="2xl"
                        color="po_txt_color_1"
                        data-role="leaderboard-qualification-value"
                      >
                        {qualificationProgress?.qualificationBets}
                        <> / </>
                        {qualificationProgress?.bets}
                      </AText>
                    </Box>
                  </Box>
                  <LeaderboardGridRow
                    place="-"
                    points={qualificationProgress?.potentialPoints ?? ''}
                    isUserPlace={true}
                    isPotentialPoints={true}
                    userId={userId}
                  />
                </>
              )}
            </Box>

            {isQualificationProgressShown && (
              <Box
                padding="ms 0 0 0"
                data-role="leaderboard-qualification-potential-wrapper"
              >
                <AText
                  breed="R"
                  size="2xl"
                  color="txt_color_7"
                  data-role="leaderboard-qualification-potential"
                >
                  {`* ${t('web.tournaments.leaderboard.potentialpoints')}`}
                </AText>
              </Box>
            )}
          </Box>

          {isTakePartButtonShown && (
            <Box
              className={styles.takePartButtonWrapper}
              justify="center"
              data-role="leaderboard-tournament-take-button-wrapper"
            >
              <TournamentTakePartButton
                tournamentId={Number(tournamentId)}
                loginRedirectTo={promoLink}
                className={styles.takePartButton}
                isUpdateLeaderboard={true}
                size="xl"
                promoId={promoId}
              />
            </Box>
          )}
        </Box>
      </Box>
    );
  }
);
