import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { maskUserId } from '@namespace/promotions';

import styles from './index.module.css';

export const LeaderboardGridRow = ({
  place,
  points,
  userId,
  prize,
  isQualificationProgress,
  isUserPlace,
  index
}) => {
  const { t } = useI18n();

  return (
    <>
      <Box
        className={clsx([
          styles.leaderboardItem,
          isUserPlace && styles.leaderboardItemYou
        ])}
      >
        <AText
          color={
            (index < 3 || isUserPlace) && !isQualificationProgress
              ? 'accent_color_2'
              : 'txt_color_4'
          }
          size="l"
          breed="B"
          className={styles.leaderboardItemText}
        >
          {place}
        </AText>
      </Box>
      <Box
        className={clsx([
          styles.leaderboardItem,
          isUserPlace && styles.leaderboardItemYou
        ])}
      >
        <AText className={styles.leaderboardItemText} size="l">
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
      >
        <AText className={styles.leaderboardItemText} size="l">
          <>
            {points}
            {isQualificationProgress && '*'}
          </>
        </AText>
      </Box>
      <Box
        className={clsx([
          styles.leaderboardItem,
          isUserPlace && styles.leaderboardItemYou,
          styles.leaderboardItemPrize
        ])}
      >
        <AText
          className={clsx([
            styles.leaderboardItemText,
            styles.leaderboardItemTextPrize
          ])}
          {...(prize ? { direction: 'ltr' } : {})}
        >
          {prize ? t(prize) : t('web.tournaments.leaderboard.noprize')}
        </AText>
      </Box>
    </>
  );
};
