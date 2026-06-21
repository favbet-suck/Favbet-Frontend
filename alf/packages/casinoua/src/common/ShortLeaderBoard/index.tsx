import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { maskUserId } from '@namespace/promotions';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

// TODO: use from promotions lib when available
type LeaderboardItem = {
  place: number;
  userId: number;
  points: number;
  prize?: string;
};

type ShortLeaderBoardProps = {
  leaderboard: LeaderboardItem[];
  isWithoutPoints?: boolean;
  classNames?: {
    leaderboardPlaceYou?: string;
  };
  userPlaceSize?: 's' | 'm' | 'l';
};

export const ShortLeaderBoard = ({
  leaderboard,
  isWithoutPoints = false,
  classNames = {},
  userPlaceSize = 'm'
}: ShortLeaderBoardProps) => {
  const currentUserId = useUserStore('id');
  const { t } = useI18n();
  const { leaderboardPlaceYou = '' } = classNames;

  return (
    <Box className={styles.wrapper} direction="column">
      {leaderboard.map(({ place, userId, points, prize }) => {
        const isUserPlace = userId === currentUserId;
        return (
          <Box
            key={`user-${userId}-info`}
            className={clsx([
              styles.leaderboardItem,
              isUserPlace && styles.leaderboardItemYou
            ])}
          >
            <Box
              className={clsx([
                styles.leaderboardPlace,
                isUserPlace && styles.leaderboardPlaceYou,
                isUserPlace && leaderboardPlaceYou
              ])}
            >
              <AText
                breed="B"
                size={userPlaceSize}
                color={isUserPlace ? 'accent_color_5' : 'accent_color_4'}
              >
                {place}
              </AText>
            </Box>

            <Box align="center" justify="start">
              <AText breed="R" size="m" color="txt_color_1">
                {isUserPlace
                  ? t('web.tournaments.leaderboard.you')
                  : maskUserId(userId)}
              </AText>
            </Box>

            {!isWithoutPoints && (
              <Box align="center" justify="center">
                <AText breed="R" size="m" color="txt_color_1">
                  {points}
                </AText>
              </Box>
            )}

            <Box align="center" justify="end" right="s">
              <AText breed="B" size="m" color="txt_color_1">
                {prize ? t(prize) : t('web.tournaments.leaderboard.noprize')}
              </AText>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
