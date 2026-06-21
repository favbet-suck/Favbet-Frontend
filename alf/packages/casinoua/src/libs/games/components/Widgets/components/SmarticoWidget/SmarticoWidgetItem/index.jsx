import { useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { LazyResponsiveImage } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { CasinoSkelet } from '../../../../CasinoSkelet';

import styles from './index.module.css';

export const SmarticoWidgetItem = ({ item, onClick }) => {
  const [isImageLoadingEnded, setIsImageLoadingEnded] = useState(false);

  const { t } = useI18n();
  const { id, title, backgroundImg, categoryImg } = item;

  return (
    <Box className={styles.wrapper} onClick={onClick}>
      <Box
        className={styles.backgroundImg}
        style={{ backgroundImage: `url(${backgroundImg})` }}
      />
      <AText breed="BU" className={styles.title}>
        {t(title)}
      </AText>
      <LazyResponsiveImage
        onLoad={() => setIsImageLoadingEnded(true)}
        onError={() => setIsImageLoadingEnded(false)}
        className={styles.image}
        draggable="false"
        src={categoryImg}
        srcSetUnitsType="w"
        sizes="(max-width: 1260px) 120px, 170px"
        sizesRange="128-500"
        alt={id}
        fullWidth={false}
        width="100%"
        height="100%"
      />
      {!isImageLoadingEnded && (
        <CasinoSkelet isImageLoadingEnded={isImageLoadingEnded} />
      )}
    </Box>
  );
};
