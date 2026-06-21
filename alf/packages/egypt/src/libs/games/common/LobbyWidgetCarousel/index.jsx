import { isEmpty } from 'lodash-es';
import { BatchCarousel } from '@alf/uikit';
import { useGetIsMainLobby } from '@namespace/games';
import { LocalizedLink, useI18n } from '@namespace/i18n';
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
      slidesPerView={7}
      spaceBetween={8}
      breakpoints={{
        320: { slidesPerView: 3 },
        768: { slidesPerView: 4 },
        1024: { slidesPerView: 5 },
        1330: { slidesPerView: 7 },
        1700: { slidesPerView: 8 },
        1880: { slidesPerView: 9 }
      }}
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
