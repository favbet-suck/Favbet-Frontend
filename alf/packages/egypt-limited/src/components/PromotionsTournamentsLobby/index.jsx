import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import {
  PROMO_TYPES,
  PromotionsBack,
  PromotionsCategories,
  PromotionsEmptyStateCompact,
  PromotionsTournamentItem
} from '@namespace/promotions';
import { useHistory } from '@namespace/router';
import { TOURNAMENT_CARD_SIZE } from '../Promo/constants';
import { splitTournaments } from './utils/splitTournaments';
import { UpcomingPromotionsCarousel } from './UpcomingPromotionsCarousel';

import styles from './index.module.css';

export const PromotionsTournamentsLobby = ({
  activePromotions,
  enabledTypes
}) => {
  const { t } = useI18n();

  const { isDesktop } = useDeviceStore();

  const { inProgressTournaments, upcomingTournaments } = useMemo(
    () => splitTournaments(activePromotions),
    [activePromotions]
  );

  const { goBack, push } = useHistory();
  const { home } = useGeneralRoutes();

  const handleClick = () => {
    if (!window.history.state || !window.history.state.idx) {
      return push(home);
    }

    return goBack();
  };

  const hasNoTournaments =
    isEmpty(inProgressTournaments) && isEmpty(upcomingTournaments);

  if (hasNoTournaments) {
    return (
      <PromotionsEmptyStateCompact
        enabledTypes={enabledTypes}
        activePromoType={PROMO_TYPES.tournament}
        onClick={handleClick}
      />
    );
  }

  return (
    <>
      {!isDesktop && <PromotionsBack onClick={handleClick} />}
      <Box
        direction="column"
        className={styles.tournamentsWrapper}
        data-role="tournaments-wrapper"
        align="start"
      >
        <Box padding="0 0 m 0" className={styles.wrapper}>
          <PromotionsCategories enabledTypes={enabledTypes} />
        </Box>
        {!isEmpty(inProgressTournaments) && (
          <Box direction="column" className={styles.wrapper}>
            <Box padding="0 0 m 0">
              <AText breed="B" className={styles.titleTxt}>
                {t('web.tournaments.active.title')}
              </AText>
            </Box>
            <Box className={styles.listContainer}>
              {inProgressTournaments.map((promo, index) => (
                <PromotionsTournamentItem
                  promo={promo}
                  key={promo.promoId}
                  index={index + 1}
                  tournamentCardSize={TOURNAMENT_CARD_SIZE.fullWidth}
                  isNeedLink={true}
                />
              ))}
            </Box>
          </Box>
        )}

        {!isEmpty(upcomingTournaments) && (
          <Box direction="column" padding="xl 0 0 0" className={styles.wrapper}>
            <UpcomingPromotionsCarousel
              upcomingPromotions={upcomingTournaments}
            />
          </Box>
        )}
      </Box>
    </>
  );
};
