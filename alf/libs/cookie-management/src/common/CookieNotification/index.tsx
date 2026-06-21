import { FC } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { BOTTOM_NAV_MENU_HEIGHT, useIsNavMenuVisible } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { cookieManagementActions } from '../../store';

import styles from './index.module.css';

type CookieNotificationProps = {
  onAllowAllClick: () => void;
  onCustomizeCookieClick: () => void;
};

const { SET_SHOW_DECLARATION } = cookieManagementActions;

export const CookieNotification: FC<CookieNotificationProps> = ({
  onAllowAllClick,
  onCustomizeCookieClick
}) => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { cookieDeclaration } = useGeneralRoutes();
  const navMenuVisible = useIsNavMenuVisible();

  const handleDeclaration = () => {
    SET_SHOW_DECLARATION(false);
    push(cookieDeclaration);
  };

  return (
    <Box
      style={{
        bottom: `${navMenuVisible ? BOTTOM_NAV_MENU_HEIGHT : 0}px`
      }}
      className={styles.cookieNotificationWrapper}
      id="cookieNotification"
      data-testid="cookie-notification"
    >
      <Box
        className={styles.cookieNotificationDescriptionBlock}
        direction="column"
      >
        <AText
          breed="B"
          className={styles.notificationTitle}
          data-testid="notification-title"
          data-role="cookie-notification-title"
        >
          {t('web.cookieManagement.notification.title')}
        </AText>
        <AText
          data-role="cookie-notification-description"
          data-testid="notification-description-text"
        >
          {t('web.cookieManagement.notification.description_1')}
          <AText
            className={styles.cookieDeclarationButton}
            onClick={handleDeclaration}
          >
            {t('web.cookieManagement.notification.description.cookiePolicy')}
          </AText>
          {t('web.cookieManagement.notification.description_2')}
        </AText>
      </Box>
      <Box className={styles.cookieNotificationButtonsBlock}>
        <Button
          className={styles.customizeCookieButton}
          intent="secondary"
          actionType="color4"
          onClick={onCustomizeCookieClick}
          size="s"
          data-testid="customize-cookie-button"
          data-role="cookie-notification-manage-cookies"
        >
          {t('web.cookieManagement.notification.button.manageCookies')}
        </Button>
        <Button
          className={styles.allowAllButton}
          intent="primary"
          actionType="color4"
          onClick={onAllowAllClick}
          size="s"
          data-testid="allow-all-button"
          data-role="cookie-notification-apply-all-cookies"
        >
          {t('web.cookieManagement.notification.button.acceptAll')}
        </Button>
      </Box>
    </Box>
  );
};
