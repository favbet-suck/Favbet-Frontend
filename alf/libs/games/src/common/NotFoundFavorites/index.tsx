import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { INotFoundFavoritesProps } from './types';

import styles from './index.module.css';

const NotFoundFavorites: React.FC<INotFoundFavoritesProps> = ({
  className = '',
  favoritesPlaceholderImage = '/images/casino/common/no_favorites.png'
}) => {
  const { t } = useI18n();
  return (
    <Box
      direction="column"
      align="center"
      flex="1"
      className={`${styles.wrapper} ${className}`}
      data-role="not-found-favorites-container"
    >
      <img
        alt="no favorites"
        className={styles.img}
        src={favoritesPlaceholderImage}
        data-role="not-found-favorites-image"
      />
      <AText
        size="l"
        breed="BU"
        align="center"
        className={styles.title}
        data-role="not-found-favorites-title"
      >
        {t('casinoGames.favorites.notFound')}
      </AText>
      <AText
        size="l"
        breed="R"
        align="center"
        className={styles.subTitle}
        data-role="not-found-favorites-sub-title"
      >
        {t('casinoGames.favorites.notFoundSubTitle')}
      </AText>
    </Box>
  );
};

export default NotFoundFavorites;
