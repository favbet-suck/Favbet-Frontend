import { isEmpty } from 'lodash-es';
import { BatchCarousel } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useGetIsMainLobby } from '../../hooks';
import { LobbyWidgetItem } from './components/LobbyWidgetItem';

import styles from './index.module.css';

const LobbyWidgetCarousel = ({
  link,
  showIcons,
  title = '',
  items = [],
  isCasinoCollections = false
}) => {
  const { t, language } = useI18n();
  const isMainLobby = useGetIsMainLobby();
  const { isDesktop } = useDeviceStore();

  if (isEmpty(items)) {
    return null;
  }

  return (
    <BatchCarousel
      language={language}
      LocalizedLink={LocalizedLink}
      title={t(title)}
      link={link}
      classNames={{
        titleClassName: styles.titleCarousel,
        sliderContainer: styles.sliderContainer,
        sliderClassName: styles.sliderClassName
      }}
      slidesPerView={5}
      spaceBetween={isDesktop ? 24 : 8}
      breakpoints={{
        0: { slidesPerView: 2 },
        320: { slidesPerView: 3 },
        542: { slidesPerView: 4 },
        712: { slidesPerView: 5 }
      }}
      showArrowsIfNoScroll={false}
      {...(isMainLobby && {
        allButton: { title: t('casinogames.carousel.all') }
      })}
    >
      {items.map((item) => (
        <LobbyWidgetItem
          showIcons={showIcons}
          key={item.id}
          item={item}
          isCasinoCollections={isCasinoCollections}
        />
      ))}
    </BatchCarousel>
  );
};

export default LobbyWidgetCarousel;
