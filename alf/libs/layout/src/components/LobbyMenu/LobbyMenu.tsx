import { memo, ReactElement, useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { useComponentConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import ProfileMenuItem from '../../common/ProfileMenuItem';
import { ProfileMenuItemItem } from '../../common/ProfileMenuItem/types';
import { MOBILE_MENU_TILES_TYPE } from '../../constants';

import styles from './index.module.css';

const LobbyMenu = (): ReactElement => {
  const {
    menuItems,
    isWithBackButton = false,
    backButtonTitle = ''
  } = useComponentConfig();
  const { t } = useI18n();
  const { home } = useGeneralRoutes();
  const { goBack, push } = useHistory();

  const handleClick = useCallback(() => {
    if (!window.history.state) {
      return push(home);
    }
    return goBack();
  }, [goBack, push, home]);

  return (
    <Box direction="column">
      {isWithBackButton && (
        <Box padding="s 0">
          <Box align="center" left="s" right="m" onClick={handleClick}>
            <Icon
              data-role="lobby-menu-header-back"
              size="s"
              name="icons/general/nav/back"
              color="line_header_txt"
            />
          </Box>
          <AText
            data-role="lobby-menu-header-title"
            breed="BU"
            size="xl"
            color="line_header_txt"
          >
            {t(backButtonTitle)}
          </AText>
        </Box>
      )}
      <Box
        data-role="lobby-menu-list"
        className={styles.wrapper}
        direction="column"
      >
        {menuItems.map((item: ProfileMenuItemItem) => (
          <ProfileMenuItem
            data-role={`lobby-menu-list-item-${item.title.split('.').pop()}`}
            item={item}
            key={item.action}
            menuType={MOBILE_MENU_TILES_TYPE.LOBBY}
            onClick={() => {}}
            classNames={{ containerClassName: styles.itemContainer }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default memo(LobbyMenu);
