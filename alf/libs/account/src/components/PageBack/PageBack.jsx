import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '@namespace/native-app/src/store/store';
import { useHistory } from '@namespace/router';
import { useWidgetStore } from '@namespace/widget';

import styles from './index.module.css';

const PageBack = ({ id }) => {
  const { t } = useI18n();
  const { config } = useConfig(id);
  const { backLink, title } = config;
  const { goBack, push, replace } = useHistory();
  const isBetHistoryPage = useWidgetStore('isBetHistoryPage');
  const { home } = useGeneralRoutes();
  const { state = {} } = useLocation();
  const search = state?.search;
  const {
    isNativeApp,
    nativeAppConfig: { pageBackVisibility }
  } = useNativeAppStore();
  const isShowPageBack = isNativeApp ? pageBackVisibility : true;

  const handleClick = useCallback(() => {
    if (!window.history.state && !backLink) {
      return push(home);
    }
    if (backLink) {
      return isBetHistoryPage
        ? replace(`${backLink}${search}`)
        : push(backLink);
    }
    return goBack();
  }, [goBack, backLink, push, replace]);

  return (
    isShowPageBack && (
      <Box
        data-role="go-back-button"
        className={styles.wrapper}
        direction="column"
      >
        <Box className={styles.header} padding="0 m" align="center">
          <Icon
            name="icons/general/nav/back"
            color="po_subheader_txt_color_1"
            size="s"
            className={styles.backIcon}
            onClick={handleClick}
          />
          <AText size="l" color="po_subheader_txt_color_1">
            {title ? t(title) : t('profile.back')}
          </AText>
        </Box>
      </Box>
    )
  );
};

export default PageBack;
