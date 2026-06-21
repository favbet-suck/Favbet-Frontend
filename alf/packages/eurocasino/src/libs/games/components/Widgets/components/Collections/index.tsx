import { Box, SwiperCarousel } from '@alf/uikit';
import { usePrepareCollectionsCategories } from '@namespace/games';
import { CasinoTypeUnion } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';
import CollectionLogo from '../../../../../../common/images/collections.png';
import { GamesHeader } from '../../../GamesSection/GamesHeader';
import { CollectionsItem } from './CollectionsItem';

import styles from './index.module.css';

type CollectionsConfig = {
  casinoType: CasinoTypeUnion;
};

const Collections = ({ config }: { config: CollectionsConfig }) => {
  const { t } = useI18n();
  const { casinoType } = config;
  const mergeCategories = usePrepareCollectionsCategories(casinoType, 3);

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
            withSliderArrow={true}
          />
        }
        navigation={{
          arrows: false
        }}
        autoPlay={false}
        animationDuration={200}
        spaceBetween={8}
        slidesPerView="auto"
      >
        {mergeCategories.map((category) => (
          <CollectionsItem
            key={category.id}
            category={category}
            casinoType={casinoType}
          />
        ))}
      </SwiperCarousel>
    </Box>
  );
};

export default Collections;
