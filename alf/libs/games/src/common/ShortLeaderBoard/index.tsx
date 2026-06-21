import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { maskUserId } from '@namespace/promotions';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

type LeaderboardItem = {
  prize: string | number;
  place: number;
  points: number;
  userId: number;
};

type ShortLeaderBoardClassNames = {
  leaderboardItem?: string;
  leaderboardPlaceYou?: string;
  leaderboardPlace?: string;
  prize?: string;
  you?: string;
};

type ShortLeaderBoardProps = {
  leaderboard?: LeaderboardItem[];
  isWithoutPoints?: boolean;
  userPlaceSize?: 's' | 'm' | 'l';
  userMaskIdStarCount?: number;
  classNames?: ShortLeaderBoardClassNames;
};

export const ShortLeaderBoard = ({
  leaderboard,
  isWithoutPoints = false,
  userPlaceSize = 's',
  userMaskIdStarCount = 5,
  classNames = {}
}: ShortLeaderBoardProps) => {
  const currentUserId = useUserStore('id');
  const { t } = useI18n();

  const {
    leaderboardItem = '',
    leaderboardPlaceYou = '',
    leaderboardPlace = '',
    prize = '',
    you = ''
  } = classNames;

  return (
    <Box className={styles.wrapper} direction="column">
      {leaderboard?.map(({ place, userId, points, prize: prizeValue }) => {
        const isUserPlace = userId === currentUserId;
        return (
          <Box
            key={`user-${userId}-info`}
            className={clsx([
              styles.leaderboardItem,
              leaderboardItem,
              isUserPlace && styles.leaderboardPlaceYou,
              isUserPlace && leaderboardPlaceYou
            ])}
          >
            <Box className={clsx(leaderboardPlace)}>
              <AText breed="B" size={userPlaceSize}>
                {place}
              </AText>
            </Box>

            <Box align="center" className={clsx(styles.you, you)}>
              <AText size="s">
                {isUserPlace
                  ? t('web.tournaments.leaderboard.you')
                  : maskUserId(userId, 2, userMaskIdStarCount)}
              </AText>
            </Box>

            {!isWithoutPoints && (
              <Box align="center" justify="center">
                <AText size="s">{points}</AText>
              </Box>
            )}

            <Box align="center" className={clsx(styles.prize, prize)}>
              <AText size="s">
                {t(
                  prizeValue == null
                    ? 'web.tournaments.leaderboard.noprize'
                    : String(prizeValue)
                )}
              </AText>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
