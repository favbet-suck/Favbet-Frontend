import { matchPath } from 'react-router';
import { omit } from 'ramda';
import { Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { useIsNavMenuVisible } from '@namespace/common';
import { formatAsUriParameters, POPUP_TYPES } from '@namespace/helpers';
import { LocalizedLink, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

const User = () => {
  const navMenuVisible = useIsNavMenuVisible();
  const { profilePage, settings, home } = useGeneralRoutes();
  const searchParams = useSearchParams();
  const { pathname, hash } = useLocation();

  const { popup } = searchParams;
  const isProfileMenuPopupOpen = popup === POPUP_TYPES.PROFILE_MENU;

  const to = (() => {
    if (!navMenuVisible) {
      return profilePage;
    }

    if (isProfileMenuPopupOpen) {
      const isSettingsPage = Boolean(
        matchPath({ path: settings, end: true }, pathname)
      );

      if (isSettingsPage) {
        return home;
      }

      const nextSearchParams = formatAsUriParameters(
        omit(['popup', 'from'], searchParams)
      );

      return `${pathname}${nextSearchParams.length ? `?${nextSearchParams}` : ''}${hash ? `#${hash}` : ''}`;
    }

    const nextSearchParams = formatAsUriParameters(
      { ...searchParams, popup: POPUP_TYPES.PROFILE_MENU },
      true
    );

    return `${pathname}?${nextSearchParams}${hash ? `#${hash}` : ''}`;
  })();

  return (
    <Box
      data-role="c-user"
      align="center"
      left="s"
      className={styles.userWrapper}
    >
      <Button
        actionType="color2"
        iconOnly={true}
        iconLeft={<Icon name="icons/nav_menu/user" size="l" />}
        intent="primary"
        size="l"
        padding="s"
        className={styles.userIcon}
        component={LocalizedLink}
        to={to}
      />
    </Box>
  );
};

export default User;
