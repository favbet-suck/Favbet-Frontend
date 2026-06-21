import { BatchCarousel } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import {
  POPUP_TYPE,
  useGameListPopups
} from '../../../../../hooks/useGameListPopups';
import { CollectionsItem } from './components/CollectionsItem';

import styles from './index.module.css';

const Collections = ({ config }) => {
  const { t } = useI18n();
  const { casinoType } = config;
  const { categoryCollections } = useOtherSettings();

  const { Popups, openPopup } = useGameListPopups(casinoType);

  if (!categoryCollections.length) {
    return null;
  }

  return (
    <>
      <BatchCarousel
        LocalizedLink={LocalizedLink}
        title={t('casinoGames.themesSlider.title')}
        classNames={{
          titleWrapper: styles.titleWrapper,
          titleClassName: styles.titleCarousel,
          sliderContainer: styles.sliderContainer,
          sliderClassName: styles.sliderClassName,
          allButtonClassName: styles.allButton
        }}
        allButton={{
          title: t('casinogames.carousel.all'),
          onClick: () => openPopup(POPUP_TYPE.COLLECTIONS_POPUP)
        }}
        slidesPerView={7}
        spaceBetween={8}
        breakpoints={{
          0: { slidesPerView: 2 },
          320: { slidesPerView: 2 },
          542: { slidesPerView: 3 },
          712: { slidesPerView: 4 },
          882: { slidesPerView: 5 },
          1123: { slidesPerView: 6 },
          1330: { slidesPerView: 7 },
          1700: { slidesPerView: 8 },
          1880: { slidesPerView: 9 }
        }}
      >
        {categoryCollections.map(({ id, logo, title }) => {
          return (
            <CollectionsItem
              key={id}
              collectionCategoryId={id}
              title={title}
              logo={logo}
              casinoType={casinoType}
            />
          );
        })}
      </BatchCarousel>
      <Popups />
    </>
  );
};

export default Collections;
