import { forwardRef, useState } from 'react';
import { AText, Box, Button, LazyLoadImage } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { CasinoSkelet } from '../../../CasinoSkelet';
import { IAnotherCasinoTypeItemProps } from './types';

import styles from './index.module.css';

export const AnotherCasinoTypeItem = forwardRef<
  HTMLDivElement,
  IAnotherCasinoTypeItemProps
>(({ category, colorList, onClick }, ref) => {
  const [isImageLoadingEnded, setIsImageLoadingEnded] = useState(false);

  const { t } = useI18n();
  const { isDesktop }: { isDesktop?: boolean } = useDeviceStore();
  const { logo, nameTranslationKey, id, title } = category;

  return (
    <Box
      ref={ref}
      className={styles.wrapper}
      onClick={onClick}
      data-role="widget-item"
    >
      {isDesktop && (
        <Box className={styles.hoverBlock} data-role="widget-item-hover-block">
          <Button
            className={styles.playButton}
            actionType="color2"
            size="l"
            data-role="widget-item-button"
          >
            <AText
              breed="BU"
              size="m"
              className={styles.hoverText}
              data-role="widget-item-hover-text"
            >
              {t('web.games.widget.livegames.play')}
            </AText>
          </Button>
        </Box>
      )}

      <AText
        breed="BU"
        size="3xl"
        color={colorList?.[id] || ''}
        className={styles.title}
        data-role="widget-item-text"
      >
        {t(nameTranslationKey || title)}
      </AText>
      <LazyLoadImage
        onLoad={() => setIsImageLoadingEnded(true)}
        onError={() => setIsImageLoadingEnded(false)}
        className={styles.lazyLoadImg}
        src={logo}
        alt={id}
        width="100%"
        height="100%"
        data-role="widget-item-img"
      />
      <CasinoSkelet isImageLoadingEnded={isImageLoadingEnded} />
    </Box>
  );
});
