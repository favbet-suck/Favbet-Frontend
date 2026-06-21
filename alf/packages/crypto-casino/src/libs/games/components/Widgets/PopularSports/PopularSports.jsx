import { BatchCarousel } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { SportItem } from './components/SportItem';
import { usePreparePopularSports } from './hooks/usePreparePopularSports';

import styles from './index.module.css';

const PopularSports = () => {
  const { t } = useI18n();
  const { preMatchSport, preMatchLobby } = useGeneralRoutes();
  const { isDesktop } = useDeviceStore();

  const preparedPopularSports = usePreparePopularSports();

  const link = isDesktop ? preMatchSport : preMatchLobby;

  return (
    <BatchCarousel
      LocalizedLink={LocalizedLink}
      title={t('web.games.widget.popularSports')}
      classNames={{
        titleClassName: styles.title,
        titleWrapper: styles.titleWrapper,
        sliderContainer: styles.sliderContainer,
        allButtonClassName: styles.allButton
      }}
      slidesPerView={11}
      spaceBetween={8}
      breakpoints={{
        0: { slidesPerView: 2 },
        320: { slidesPerView: 3 },
        542: { slidesPerView: 4 },
        712: { slidesPerView: 5 },
        882: { slidesPerView: 6 },
        1023: { slidesPerView: 7 },
        1330: { slidesPerView: 8 },
        1508: { slidesPerView: 9 },
        1700: { slidesPerView: 10 },
        1880: { slidesPerView: 11 }
      }}
      allButton={{
        title: t('casinogames.carousel.all')
      }}
      link={link}
    >
      {preparedPopularSports.map(({ id, ...props }) => (
        <SportItem key={id} {...props} />
      ))}
    </BatchCarousel>
  );
};

export default PopularSports;
