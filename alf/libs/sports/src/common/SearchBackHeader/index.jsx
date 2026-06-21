import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { useConfig } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

const SearchBackHeader = ({ id }) => {
  const { t } = useI18n();
  const { config } = useConfig(id);
  const { title } = config;
  const { goBack } = useHistory();

  const handleBackClick = useCallback(() => {
    goBack();
  }, [goBack]);

  return (
    <Box align="center" padding="0 s" bottom="s" className={styles.container}>
      <Box
        data-role="search-back-header-icon"
        padding="s"
        onClick={handleBackClick}
        className={styles.back}
      >
        <Icon
          size="s"
          color="line_header_txt"
          name="icons/general/nav/back"
          className={styles.icon}
        />
      </Box>
      <AText
        data-role="search-back-header-title"
        breed="BU"
        size="xl"
        color="line_header_txt"
        overflow="ellipsis"
        className={styles.title}
      >
        {t(title)}
      </AText>
    </Box>
  );
};

export default SearchBackHeader;
