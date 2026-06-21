import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const SportsLobbyHeader = ({ id }) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { config = {} } = useConfig(id);
  const {
    title = '',
    isShowSearch = true,
    isShowLiveCalendar = false
  } = config;
  const { sportSearch, liveCalendar } = useGeneralRoutes();

  const handleClick = useCallback(() => {
    push(sportSearch);
  }, [push, sportSearch]);

  return (
    <Box
      data-role="sports-lobby-header"
      className={styles.wrapper}
      align="center"
      justify="between"
    >
      <Box gap="s" onClick={handleClick} padding="s" flex={1} align="center">
        {isShowSearch && (
          <Icon
            name="icons/general/action/search"
            color="line_header_txt"
            size="m"
            data-role="sports-lobby-header-search"
          />
        )}
        <AText
          data-role="sports-lobby-header-title"
          breed="BU"
          size="xl"
          color="line_header_txt"
        >
          {t(`web.sportsbook.lobby.title.${title}`)}
        </AText>
      </Box>
      {isShowLiveCalendar && (
        <Box
          onClick={() => push(liveCalendar)}
          gap="s"
          align="center"
          data-role="sports-lobby-header-live-calendar"
          padding="s"
        >
          <Icon
            name="icons/general/item/calendar"
            color="line_header_txt"
            size="m"
          />
          <AText size="m" breed="BU">
            {t('header.submenu.liveCalendar')}
          </AText>
        </Box>
      )}
    </Box>
  );
};
