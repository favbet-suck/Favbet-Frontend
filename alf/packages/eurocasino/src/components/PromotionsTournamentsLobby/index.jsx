import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PromotionsTournamentItem } from '@namespace/promotions';
import { TOURNAMENT_CARD_SIZE } from '../Promo/constants';

import styles from './index.module.css';

const splitTournaments = (activePromotions) => {
  const currentDate = new Date();
  const inProgress = [];
  const upcoming = [];

  activePromotions.forEach((promo) => {
    const promoStartDate = new Date(promo.periodStart);

    if (promoStartDate > currentDate) {
      upcoming.push(promo);
    } else {
      inProgress.push(promo);
    }
  });

  return { inProgressTournaments: inProgress, upcomingTournaments: upcoming };
};

export const PromotionsTournamentsLobby = ({ activePromotions }) => {
  const { t } = useI18n();

  const { inProgressTournaments, upcomingTournaments } =
    splitTournaments(activePromotions);
  const { isDesktop } = useDeviceStore();

  return (
    <Box
      direction="column"
      gap="m"
      className={styles.tournamentsWrapper}
      data-role="tournaments-wrapper"
      align="start"
    >
      {!isDesktop && (
        <AText
          breed="B"
          color="txt_color_1"
          size="xl"
          className={styles.titleClass}
        >
          {t('web.tournaments.lobby.title')}
        </AText>
      )}
      {!isEmpty(inProgressTournaments) && (
        <Box direction="column" className={styles.activeWrapper}>
          <Box gap="s" direction="row" align="center" padding="0 0 m 0">
            <Icon size="l" name="icons/categories/dice_games" />
            <AText size="xl" breed="B">
              {t('web.tournaments.active.title')}
            </AText>
          </Box>
          <Box className={styles.fullWidthListContainer}>
            {inProgressTournaments.map((promo, index) => (
              <PromotionsTournamentItem
                promo={promo}
                key={promo.promoId}
                index={index + 1}
                tournamentCardSize={TOURNAMENT_CARD_SIZE.fullWidth}
              />
            ))}
          </Box>
        </Box>
      )}

      {!isEmpty(upcomingTournaments) && (
        <Box direction="column" className={styles.upcomingWrapper}>
          <Box gap="s" direction="row" align="center" padding="0 0 m 0">
            <Icon size="l" name="icons/categories/dice_games" />
            <AText size="xl" breed="B">
              {t('web.tournaments.upcoming.title')}
            </AText>
          </Box>
          <Box className={styles.fullWidthListContainer}>
            {upcomingTournaments.map((promo, index) => (
              <PromotionsTournamentItem
                promo={promo}
                key={promo.promoId}
                index={index + 1}
                tournamentCardSize={TOURNAMENT_CARD_SIZE.fullWidth} // if you want to use the "skinny" card, change container class as well - fullWidthListContainer => skinnyListContainer
              />
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
};
