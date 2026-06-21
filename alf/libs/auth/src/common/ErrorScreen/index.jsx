import { useEffect } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { Header, useStepperCtxStore } from '@namespace/common';
import { scrollTo } from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';

import styles from './index.module.css';

const ErrorScreen = ({ header, itemClassNames = {}, message, submitBtn }) => {
  const { t } = useI18n();
  const { home } = useGeneralRoutes();
  const errorCode = useStepperCtxStore('errorCode');
  const {
    stepperWrapperClassName,
    headerClassName,
    contentContainer,
    title,
    errorMessage
  } = itemClassNames;

  useEffect(() => {
    scrollTo();
  }, []);

  return (
    <Box
      direction="column"
      align="center"
      className={`${styles.wrapper} ${stepperWrapperClassName}`}
    >
      <Header
        header={header}
        className={`${styles.header} ${headerClassName}`}
      />

      <Box
        className={clsx([styles.container, contentContainer])}
        direction="column"
        align="center"
      >
        <Image name="general/error" className={styles.icon} />
        <AText
          className={clsx([styles.title, styles.error, title])}
          size="l"
          breed="B"
          color="po_txt_color_1"
        >
          {t('stepper.error')}
        </AText>
        <AText
          color="po_txt_color_1"
          size="m"
          align="center"
          className={clsx([styles.message, errorMessage])}
        >
          <AText component="span">{`${t('stepper.errorText')}: `}</AText>
          {message || t(`accountingMessages.${errorCode}`)}
        </AText>

        {submitBtn || (
          <LocalizedLink to={home} className={styles.homeLink}>
            <AText color="btn_quaternary_color_3" size="m" breed="BU">
              {t('stepper.homeLink')}
            </AText>
          </LocalizedLink>
        )}
      </Box>
    </Box>
  );
};

export default ErrorScreen;
