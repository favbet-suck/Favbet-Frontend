import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { maskUserId } from '@namespace/promotions';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

export const ShortLeaderBoard = ({ leaderboard, currency = '' }) => {
  const { t } = useI18n();
  const currentUserId = useUserStore('id');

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
            <Box className={clsx([styles.leaderboardPlace])}>
              <AText
                breed="B"
                size="m"
                color={isUserPlace ? 'accent_color_2' : 'txt_color_1'}
              >
                {place}
              </AText>
            </Box>

            <Box align="center" justify="center">
              <AText breed="R" size="m" color="txt_color_1">
                {isUserPlace
                  ? t('web.tournaments.leaderboard.you')
                  : maskUserId(userId)}
              </AText>
            </Box>

            <Box align="center" justify="center">
              <AText breed="R" size="m" color="txt_color_1">
                {points}
              </AText>
            </Box>

            <Box
              gap="xs"
              align="center"
              justify="center"
              right="s"
              className={styles.prizeText}
            >
              <AText
                breed="B"
                size="m"
                color="txt_color_1"
                {...(prize ? { direction: 'ltr' } : {})}
              >
                {prize ? t(prize) : t('web.tournaments.leaderboard.noprize')}
              </AText>
              {Boolean(prize) && (
                <AText breed="B" size="m" color="txt_color_1">
                  {currency}
                </AText>
              )}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
