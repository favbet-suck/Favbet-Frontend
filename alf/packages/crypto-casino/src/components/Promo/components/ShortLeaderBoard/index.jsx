import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { maskUserId } from '@namespace/promotions';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

export const ShortLeaderBoard = ({ leaderboard, classNames }) => {
  const currentUserId = useUserStore('id');
  const { t } = useI18n();

  return (
    <Box className={styles.wrapper} direction="column">
      {leaderboard.map(({ place, userId, points, prize }) => {
        const isUserPlace = userId === currentUserId;

        return (
          <Box
            key={`user-${userId}-info`}
            className={clsx([
              styles.leaderboardItem,
              isUserPlace && styles.leaderboardItemYou,
              classNames?.leaderboardItem,
              isUserPlace && classNames?.leaderboardPlaceYou
            ])}
          >
            <Box
              className={clsx([
                styles.leaderboardPlace,
                classNames?.leaderboardPlace
              ])}
            >
              <AText
                breed="B"
                color={isUserPlace ? 'accent_color_2' : 'txt_color_1'}
              >
                {place}
              </AText>
            </Box>

            <Box align="center" justify="center">
              <AText breed="R">
                {isUserPlace
                  ? t('web.tournaments.leaderboard.you')
                  : maskUserId(userId)}
              </AText>
            </Box>

            <Box align="center" justify="center">
              <AText breed="R">{points}</AText>
            </Box>

            <Box
              align="center"
              justify="center"
              className={clsx([styles.prize, classNames?.prize])}
            >
              <AText breed="B" size="m">
                {prize ? t(prize) : t('web.tournaments.leaderboard.noprize')}
              </AText>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};
