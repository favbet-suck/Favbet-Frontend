import { useCallback } from 'react';
import { AText, Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory } from '@namespace/router';
import { useWidgetStore } from '@namespace/widget';

import styles from './index.module.css';

type PageBackProps = {
  id: string;
};

const PageBack = ({ id }: PageBackProps) => {
  const { t } = useI18n();
  const { config } = useConfig(id);
  const { backLink, title } = config;
  const { goBack, push, replace } = useHistory();
  const isBetHistoryPage = useWidgetStore('isBetHistoryPage');
  const { home } = useGeneralRoutes();
  const { state = {} } = useLocation();
  const search = state?.search;
  const { isDesktop } = useDeviceStore();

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
    <Box
      data-role="go-back-button"
      className={styles.wrapper}
      direction="column"
    >
      <Box onClick={handleClick} className={styles.header} align="center">
        <Box className={styles.backIconWrapper}>
          <Icon
            name="icons/general/nav/left"
            color="po_subheader_txt_color_1"
            size="xs"
            className={styles.backIcon}
          />
        </Box>
        <AText
          breed="B"
          size="xl"
          color={isDesktop ? 'txt_color_1' : 'po_subheader_txt_color_1'}
        >
          {title ? t(title) : t('profile.back')}
        </AText>
      </Box>
    </Box>
  );
};

export default PageBack;
