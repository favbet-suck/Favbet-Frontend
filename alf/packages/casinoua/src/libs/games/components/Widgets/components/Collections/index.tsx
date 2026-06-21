import { useState } from 'react';
import { Box, SwiperCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { usePrepareCollectionsCategories } from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import CollectionLogo from '../../../../../../common/images/collections.png';
import { CollectionsPopup } from '../../../CollectionsPopup';
import { GamesHeader } from '../../../GamesSection/GamesHeader';
import { CollectionsItem } from './CollectionsItem';

import styles from './index.module.css';

type CollectionsConfig = {
  casinoType: CasinoTypeUnion;
};

const Collections = ({ config }: { config: CollectionsConfig }) => {
  const [popupsStatus, setPopupsStatus] = useState(false);
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { casinoType } = config;
  const mergeCategories = usePrepareCollectionsCategories(casinoType, 3);

  const handleCollectionsToggle = () => setPopupsStatus(!popupsStatus);

  if (!mergeCategories.length) {
    return null;
  }

  return (
    <Box>
      <SwiperCarousel
        className={styles.carousel}
        headerComponent={
          <GamesHeader
            title={t('web.games.widget.collections')}
            logo={CollectionLogo}
            {...(isDesktop
              ? {
                  withSliderArrow: true
                }
              : {
                  withSliderArrow: false,
                  viewAllText: 'web.games.widget.collections.all',
                  handelViewAllClick: handleCollectionsToggle
                })}
          />
        }
        navigation={{
          arrows: false
        }}
        autoPlay={false}
        animationDuration={200}
        spaceBetween={16}
        slidesPerView={1.2}
        breakpoints={{
          0: { slidesPerView: 1.2 },
          400: { slidesPerView: 1.4 },
          500: { slidesPerView: 1.6 },
          600: { slidesPerView: 1.9 },
          700: { slidesPerView: 2.4 },
          768: { slidesPerView: 2.7 },
          900: { slidesPerView: 3.2 },
          1024: { slidesPerView: 2.6 },
          1100: { slidesPerView: 2.9 },
          1200: { slidesPerView: 3.3 },
          1300: { slidesPerView: 3.6 },
          1400: { slidesPerView: 3.9 },
          1500: { slidesPerView: 4.2 },
          1600: { slidesPerView: 4.6 },
          1700: { slidesPerView: 4.9 },
          1800: { slidesPerView: 5.2 },
          1900: { slidesPerView: 5.5 }
        }}
      >
        {mergeCategories.map((category) => (
          <CollectionsItem
            key={category.id}
            category={category}
            casinoType={casinoType}
          />
        ))}
      </SwiperCarousel>
      <CollectionsPopup
        isOpen={popupsStatus}
        casinoType={casinoType}
        onClose={handleCollectionsToggle}
      />
    </Box>
  );
};

export default Collections;
