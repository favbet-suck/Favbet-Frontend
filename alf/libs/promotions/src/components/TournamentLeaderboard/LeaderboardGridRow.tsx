import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { maskUserId } from '../../utils';

import styles from './index.module.css';

type LeaderboardGridRowProps = {
  place: number | string;
  points: number | string;
  userId: number | string;
  prize?: number | string;
  isPotentialPoints?: boolean;
  isUserPlace?: boolean;
};

export const LeaderboardGridRow = ({
  place,
  points,
  userId,
  prize,
  isPotentialPoints,
  isUserPlace
}: LeaderboardGridRowProps) => {
  const { t } = useI18n();

  return (
    <>
      <Box
        className={clsx([
          styles.leaderboardItem,
          isUserPlace && styles.leaderboardItemYou
        ])}
        data-role="leaderboard-item-place-wrapper"
      >
        <AText
          breed={isUserPlace ? 'B' : 'R'}
          className={styles.leaderboardItemText}
          data-role="leaderboard-item-place"
        >
          {place}
        </AText>
      </Box>
      <Box
        className={clsx([
          styles.leaderboardItem,
          isUserPlace && styles.leaderboardItemYou
        ])}
        data-role="leaderboard-item-you-wrapper"
      >
        <AText
          className={styles.leaderboardItemText}
          data-role="leaderboard-item-you"
        >
          {isUserPlace
            ? t('web.tournaments.leaderboard.you')
            : maskUserId(userId)}
        </AText>
      </Box>
      <Box
        className={clsx([
          styles.leaderboardItem,
          isUserPlace && styles.leaderboardItemYou
        ])}
        data-role="leaderboard-item-points-wrapper"
      >
        <AText
          className={styles.leaderboardItemText}
          data-role="leaderboard-item-points"
        >
          <>
            {points}
            {isPotentialPoints && '*'}
          </>
        </AText>
      </Box>
      <Box
        className={clsx([
          styles.leaderboardItem,
          isUserPlace && styles.leaderboardItemYou,
          styles.leaderboardItemPrize
        ])}
        data-role="leaderboard-item-prize-wrapper"
      >
        <AText
          className={clsx([
            styles.leaderboardItemText,
            styles.leaderboardItemTextPrize
          ])}
          data-role="leaderboard-item-prize"
        >
          {prize
            ? t(prize?.toString())
            : t('web.tournaments.leaderboard.noprize')}
        </AText>
      </Box>
    </>
  );
};
