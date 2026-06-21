import { type ReactElement } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useHead } from '@namespace/common';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type ClassNames = {
  pageWrapper?: string;
};

type CompactErrorPage = {
  errorCode?: string | number;
  classNames?: ClassNames;
  buttonFullWidth?: boolean;
};

export const CompactErrorPage = ({
  errorCode = '',
  classNames = {},
  buttonFullWidth = true
}: CompactErrorPage): ReactElement => {
  const { t } = useI18n();
  const { pageWrapper = '' } = classNames;

  useHead({
    meta: [{ name: 'prerender-status-code', content: errorCode }]
  });

  return (
    <Box
      className={clsx(styles.page404, pageWrapper)}
      direction="column"
      justify="center"
      align="center"
    >
      <Box className={styles.block} gap="lg" direction="column" align="center">
        <img src="/images/page404/404.png" alt="error" width="265px" />

        <Box justify="center" align="center" direction="column" gap="s">
          <AText align="center" breed="BU" size="xl" color="po_txt_color_1">
            {t('404page.pageNotFound')}
          </AText>
          <AText align="center" breed="R" size="s" color="po_txt_color_1">
            {t('404page.pageNotFound.description')}
          </AText>
        </Box>

        <Box justify="center" className={styles.buttonWrapper}>
          <Button
            type="primary"
            component={LocalizedLink}
            actionType="color2"
            size="l"
            fullWidth={buttonFullWidth}
          >
            {t('404page.home')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
