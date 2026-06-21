import React from 'react';
import { AText, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useGetGameGoBack } from '../../hooks';
import { ICasinoSearchBackHeaderProps } from './types';

import styles from './index.module.css';

export const CasinoSearchBackHeader: React.FC<ICasinoSearchBackHeaderProps> = ({
  lobbyUrl,
  onGoBack = () => {}
}) => {
  const { t } = useI18n();
  const goBack = useGetGameGoBack(lobbyUrl);

  return (
    <Box
      align="center"
      padding="0 s"
      bottom="xs"
      className={styles.container}
      data-role="casino-search-header"
    >
      <Box
        padding="s"
        onClick={() => {
          goBack();
          onGoBack();
        }}
        className={styles.back}
        data-role="go-back-container"
      >
        <Icon
          size="s"
          color="line_header_txt"
          name="icons/general/nav/back"
          data-role="go-back-icon"
        />
      </Box>
      <AText
        breed="BU"
        size="xl"
        color="line_header_txt"
        overflow="ellipsis"
        className={styles.title}
        data-role="games-search-placeholder"
      >
        {t('web.games.search.placeholder')}
      </AText>
    </Box>
  );
};
