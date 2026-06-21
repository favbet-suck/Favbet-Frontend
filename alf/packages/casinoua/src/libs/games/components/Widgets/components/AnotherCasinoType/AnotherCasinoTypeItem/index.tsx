import { forwardRef } from 'react';
import { AText, Box } from '@alf/uikit';
import { LazyResponsiveImage } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { IGamesCategory } from '@namespace/games/src/types';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type IAnotherCasinoTypeItemProps = {
  category: IGamesCategory;
  colorList: Record<string, string>;
  onClick: () => void;
};

export const AnotherCasinoTypeItem = forwardRef<
  HTMLDivElement,
  IAnotherCasinoTypeItemProps
>(({ category, colorList, onClick }, ref) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { logo, id, title } = category;

  return (
    <Box ref={ref} className={styles.wrapper} onClick={onClick}>
      {isDesktop && (
        <Box className={styles.hoverBlock}>
          <AText
            breed="BU"
            size="m"
            color="btn_quaternary_color_3"
            className={styles.hoverText}
          >
            {t('web.games.widget.livegames.play')}
          </AText>
        </Box>
      )}

      <AText
        breed="BU"
        size="xl"
        color={colorList?.[id]?.replaceAll('-', '') || ''}
        className={styles.title}
      >
        {t(title)}
      </AText>
      <LazyResponsiveImage
        className={styles.lazyLoadImg}
        src={logo}
        srcSetUnitsType="w"
        sizes="(max-width: 768px) 175px, 260px"
        sizesRange="128-828"
        alt={id}
        width="100%"
        height="100%"
      />
    </Box>
  );
});
