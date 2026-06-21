import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useConfig, useGeneralRoutes } from '@namespace/cms';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useSearchParams } from '@namespace/router';
import { useWidgetStore } from '@namespace/widget';

import styles from './index.module.css';

const PageBack = ({ id }) => {
  const { t } = useI18n();
  const { config } = useConfig(id);
  const { backLink, title, type } = config;
  const isCompact = type === 'compact';
  const { goBack, push, replace } = useHistory();
  const isBetHistoryPage = useWidgetStore('isBetHistoryPage');
  const { home, deposit } = useGeneralRoutes();
  const { state = {} } = useLocation();
  const search = state?.search;

  const { type: typeURL = '', paymentType = '' } = useSearchParams();

  const handleClick = useCallback(() => {
    if (!window.history.state && !backLink) {
      return push(home);
    }
    if (paymentType) {
      return replace(`${deposit}?tab=${paymentType}`);
    }
    if (backLink) {
      return isBetHistoryPage
        ? replace(`${backLink}${search}`)
        : push(backLink);
    }
    return goBack();
  }, [goBack, backLink, push, replace, typeURL, paymentType]);

  return (
    <Box
      data-role="go-back-button"
      className={clsx([styles.wrapper, isCompact && styles.compactWrapper])}
      direction="column"
    >
      <Box
        onClick={handleClick}
        className={clsx([styles.header, isCompact && styles.compactHeader])}
        gap="s"
      >
        <Icon
          name="icons/general/nav/left"
          color="po_subheader_txt_color_1"
          size="m"
          className={styles.backIcon}
        />
        <AText breed="B" size="xl" color="po_subheader_txt_color_1">
          {title ? t(title) : t('profile.back')}
        </AText>
      </Box>
    </Box>
  );
};

export default PageBack;
