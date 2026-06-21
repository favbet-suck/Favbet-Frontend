import { BatchCarousel, Box } from '@alf/uikit';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { PromotionsTournamentItem } from '@namespace/promotions';
import { TOURNAMENT_CARD_SIZE } from '../../Promo/constants';

import styles from './index.module.css';

export const UpcomingPromotionsCarousel = ({ upcomingPromotions }) => {
  const { t, language } = useI18n();

  return (
    <Box direction="row" className={styles.sliderContainer}>
      <BatchCarousel
        language={language}
        LocalizedLink={LocalizedLink}
        classNames={{
          titleWrapper: styles.titleWrapper,
          titleClassName: styles.titleTxt
        }}
        title={t(`web.tournaments.upcoming.title`)}
        slidesPerView="auto"
        spaceBetween={16}
        breakpoints={{
          320: { slidesPerView: 1 },
          480: { slidesPerView: 1.5 },
          720: { slidesPerView: 2 },
          992: { slidesPerView: 3 }
        }}
        showDots={true}
      >
        {upcomingPromotions.map((promo, index) => (
          <PromotionsTournamentItem
            promo={promo}
            key={promo.promoId}
            index={index + 1}
            tournamentCardSize={TOURNAMENT_CARD_SIZE.skinny}
          />
        ))}
      </BatchCarousel>
    </Box>
  );
};
