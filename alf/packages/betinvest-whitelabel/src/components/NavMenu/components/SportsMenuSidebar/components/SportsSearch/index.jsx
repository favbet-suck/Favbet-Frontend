import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const SportsSearch = ({ id }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { config = {} } = useConfig(id);
  const { isShowSearch = true } = config;
  const { sportSearch } = useGeneralRoutes();
  const logAmplitude = useLogAmplitude();

  const handleClick = useCallback(() => {
    logAmplitude({ actionName: LOG_ACTIONS.SEARCH_INPUT, isMatchPath: true });
    push(sportSearch);
  }, [logAmplitude, push, sportSearch]);

  return (
    <Box
      className={styles.wrapper}
      align="center"
      onClick={handleClick}
      gap="s"
    >
      {isShowSearch && (
        <Icon
          name="icons/general/state/search"
          color="sm_search_icon_default"
          size="s"
        />
      )}
      <AText breed="R" size="m" color="sm_search_txt_default">
        {t('sportsBookSearch.searchPlaceholder')}
      </AText>
    </Box>
  );
};
