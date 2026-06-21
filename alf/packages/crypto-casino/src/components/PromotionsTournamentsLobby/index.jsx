import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import {
  PromotionsBack,
  PromotionsCategories,
  PromotionsTournamentItem
} from '@namespace/promotions';
import { TOURNAMENT_CARD_SIZE } from '../Promo/constants';
import { PromoSection } from '../PromotionsLobby/PromoSection';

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

export const PromotionsTournamentsLobby = ({
  activePromotions,
  enabledTypes
}) => {
  const { inProgressTournaments, upcomingTournaments } =
    splitTournaments(activePromotions);
  const { isDesktop } = useDeviceStore();

  return (
    <>
      {!isDesktop && <PromotionsBack />}
      <Box
        direction="column"
        className={clsx([styles.tournamentsWrapper])}
        data-role="tournaments-wrapper"
        align="start"
      >
        <Box
          padding={isDesktop ? '0 0 m 0' : '0'}
          className={styles.categoriesWrapper}
        >
          <PromotionsCategories enabledTypes={enabledTypes} />
        </Box>
        {!isEmpty(inProgressTournaments) && (
          <PromoSection
            promos={inProgressTournaments}
            isUseShowMoreSplitButton={true}
            Component={PromotionsTournamentItem}
            customTitleKey="web.tournaments.active.title"
            tournamentCardSize={TOURNAMENT_CARD_SIZE.fullWidth}
            name="activeTournaments"
            showConfig={{
              activeTournaments: 3
            }}
            lobbyGap="m"
            className={styles.promoSection}
            containerClassName={isDesktop && styles.fullWidthListContainer}
          />
        )}
        {!isEmpty(upcomingTournaments) && (
          <PromoSection
            promos={upcomingTournaments}
            isUseShowMoreSplitButton={true}
            Component={PromotionsTournamentItem}
            customTitleKey="web.tournaments.upcoming.title"
            tournamentCardSize={TOURNAMENT_CARD_SIZE.fullWidth}
            name="upcomingTournaments"
            showConfig={{
              upcomingTournaments: 3
            }}
            lobbyGap="m"
            className={clsx(styles.promoSection, styles.promoSectionPadding)}
            containerClassName={isDesktop && styles.fullWidthListContainer}
          />
        )}
      </Box>
    </>
  );
};
