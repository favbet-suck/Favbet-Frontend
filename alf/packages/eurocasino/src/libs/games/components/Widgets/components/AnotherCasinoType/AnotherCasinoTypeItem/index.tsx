import { forwardRef } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LazyResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { IGamesCategory } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type IAnotherCasinoTypeItemProps = {
  category: IGamesCategory;
  onClick: () => void;
};

export const AnotherCasinoTypeItem = forwardRef<
  HTMLDivElement,
  IAnotherCasinoTypeItemProps
>(({ category, onClick }, ref) => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();
  const { logo, id, title } = category;

  return (
    <Box ref={ref} className={styles.wrapper} onClick={onClick}>
      {isDesktop && (
        <Box className={styles.hoverBlock}>
          <Button intent="primary" className={styles.hoverPlayBtn} size="xl">
            <AText breed="BU" size="m" color="btn_primary_txt_color_1">
              {t('web.games.widget.livegames.play')}
            </AText>
          </Button>
        </Box>
      )}
      <AText breed="BU" size="m" className={styles.title} color="txt_color_1">
        {t(title)}
      </AText>
      <LazyResponsiveImage
        className={styles.lazyLoadImg}
        src={logo}
        srcSetUnitsType="w"
        sizes="190px, 126px"
        alt={id}
        width="100%"
        height="100%"
      />
    </Box>
  );
});
