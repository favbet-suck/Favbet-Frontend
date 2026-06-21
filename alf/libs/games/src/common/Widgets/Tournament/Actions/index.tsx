import { useCallback } from 'react';
import clsx from 'clsx';
import { Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { TournamentTakePartButton } from '@namespace/promotions/src/common/TournamentTakePartButton';
import { LeaderboardPrize } from '@namespace/promotions/src/store/types';
import {
  Leaderboard,
  QualificationProgress as QualificationProgressType
} from '@namespace/promotions/src/tournamentsLeaderboardsStore/types';
import type { ActionTypes } from '@namespace/uikit/src/components/Button/types';
import { ShortLeaderBoard } from '../../../ShortLeaderBoard';
import { useLeaderboardRowsWithPrizes } from '../useLeaderboardRowsWithPrizes';
import { QualificationProgress } from './QualificationProgress';

import styles from './index.module.css';

type ClassNames = {
  takePartBtnWrapper?: string;
  detailsButton?: string;
  leaderboardWrapper?: string;
  leaderboard?: string;
  qualificationProgress?: Record<string, string>;
};

type ActionButtonProps = {
  actionType?: ActionTypes;
  size?: 's' | 'm' | 'l' | 'xl';
};

type Props = {
  cardContentSettings: {
    isUpcomingTournament?: boolean;
    isQualificationProgressBarShown?: boolean;
    isLeaderboardShown?: boolean;
    isUserBlockedShown?: boolean;
    isTakePartButtonShown?: boolean;
  };
  promoLink: string;
  qualificationProgress?: QualificationProgressType;
  leaderboard?: Leaderboard[] | null;
  leaderboardPrizes?: LeaderboardPrize[];
  tournamentId?: string;
  promoId?: string;
  classNames?: ClassNames;
  qualificationProgressProps?: Record<string, unknown>;
  leaderboardProps?: {
    isWithoutPoints?: boolean;
    userMaskIdStarCount?: number;
  };
  actionButtonProps?: ActionButtonProps;
};

export const TournamentActions = ({
  cardContentSettings,
  promoLink,
  qualificationProgress,
  leaderboard,
  leaderboardPrizes,
  tournamentId,
  promoId,
  classNames = {},
  qualificationProgressProps = {},
  leaderboardProps = {},
  actionButtonProps = {
    actionType: 'color2',
    size: 'l'
  }
}: Props) => {
  const { t } = useI18n();
  const logAmplitude = useLogAmplitude();

  const { isWithoutPoints = true, userMaskIdStarCount } = leaderboardProps;

  const leaderboardRows = useLeaderboardRowsWithPrizes(
    leaderboard,
    leaderboardPrizes
  );

  const onDetailsButtonClick = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.PROMOS_TOURNAMENT_PAGE_OPEN,
      attributes: {
        section_name: 'casino',
        tournament_id: tournamentId ?? '',
        tournament_name: promoId ?? ''
      }
    });
  }, [logAmplitude, promoId, tournamentId]);

  return (
    <>
      {cardContentSettings.isUpcomingTournament && (
        <Box
          className={clsx(
            styles.takePartBtnWrapper,
            classNames.takePartBtnWrapper
          )}
        >
          <Button
            component={LocalizedLink}
            to={promoLink}
            className={clsx(styles.detailsButton, classNames.detailsButton)}
            isNextButton={true}
            onClick={onDetailsButtonClick}
            {...actionButtonProps}
          >
            {t('web.games.widget.tournament.details')}
          </Button>
        </Box>
      )}

      {cardContentSettings.isQualificationProgressBarShown && (
        <QualificationProgress
          progress={qualificationProgress}
          progressColor="accent_color_3"
          containerColor="po_txt_color_3"
          textSize="l"
          labelColor="txt_color_4"
          valueColor="txt_color_4"
          labelBreed="BU"
          valueBreed="BU"
          classNames={classNames.qualificationProgress}
          {...qualificationProgressProps}
        />
      )}

      {cardContentSettings.isLeaderboardShown && (
        <Box
          className={clsx(
            styles.leaderboardWrapper,
            classNames.leaderboardWrapper
          )}
        >
          <ShortLeaderBoard
            leaderboard={leaderboardRows}
            isWithoutPoints={isWithoutPoints}
            userPlaceSize="l"
            userMaskIdStarCount={userMaskIdStarCount}
          />
        </Box>
      )}

      {cardContentSettings.isTakePartButtonShown && (
        <Box
          className={clsx(
            styles.takePartBtnWrapper,
            classNames.takePartBtnWrapper
          )}
        >
          <TournamentTakePartButton
            loginRedirectTo={promoLink}
            tournamentId={tournamentId || ''}
            sectionName="casino"
            promoId={promoId}
            {...actionButtonProps}
          />
        </Box>
      )}
    </>
  );
};
