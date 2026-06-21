import { Box, SwiperCarousel } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useOtherSettings } from '@namespace/cms';
import { PROVIDER_HEADER_TYPE } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n, useLocation } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { GamesHeader } from '../../../GamesSection/GamesHeader';
import { SmarticoWidgetItem } from './SmarticoWidgetItem';

import styles from './index.module.css';

export const SmarticoWidget = () => {
  const { isDesktop } = useDeviceStore();
  const { push } = useHistory();
  const { pathname } = useLocation();
  const { t } = useI18n();
  const { smarticoLobbyWidget = {} } = useOtherSettings();

  const { smarticoWidgetLogo = '', smarticoWidgetData = [] } =
    smarticoLobbyWidget;

  const onCardClick = (categoryName, categoryPosition) => {
    logAction(LOG_ACTIONS.CASINO_WIDGET_SMARTICO_CLICK, {
      mechanic_name: categoryName,
      mechanic_position: categoryPosition + 1 // start from 1
    });
    push(`${pathname}?sFrame=${PROVIDER_HEADER_TYPE.SMARTICO}/${categoryName}`);
  };

  if (!smarticoWidgetData.length) {
    return null;
  }

  return (
    <Box direction="column" align="center">
      <SwiperCarousel
        allowTouchMove={!isDesktop}
        className={styles.carousel}
        headerComponent={
          <GamesHeader
            title={t('web.games.widget.smartico')}
            logo={smarticoWidgetLogo}
          />
        }
        navigation={{ arrows: false }}
        autoPlay={false}
        spaceBetween={isDesktop ? 16 : 8}
        breakpoints={{
          0: { slidesPerView: 1.8 },
          320: { slidesPerView: 2.2 },
          500: { slidesPerView: 2.4 },
          550: { slidesPerView: 2.8 },
          768: { slidesPerView: 3.7 },
          900: { slidesPerView: 3.7 },
          1024: { slidesPerView: 4 }
        }}
      >
        {smarticoWidgetData.map((item, index) => {
          return (
            <SmarticoWidgetItem
              key={item.id}
              item={item}
              onClick={() => onCardClick(item.id, index)}
            />
          );
        })}
      </SwiperCarousel>
    </Box>
  );
};
