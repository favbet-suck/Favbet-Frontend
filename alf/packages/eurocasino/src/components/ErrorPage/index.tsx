import { useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useHead } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type ErrorPageProps = {
  errorCode?: string;
  classNames?: {
    pageWrapper?: string;
    bgWrapper?: string;
    ray?: string;
  };
};

export const ErrorPage = ({
  errorCode = '',
  classNames = {}
}: ErrorPageProps) => {
  const [isBgError, setIsBgError] = useState(false);
  const [isRayImgError, setIsRayImgError] = useState(false);
  const [is404ImgError, setIs404ImgError] = useState(false);

  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();

  const { pageWrapper = '', bgWrapper = '', ray = '' } = classNames;
  const imageCode = ['500'].includes(errorCode) ? errorCode : '404';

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
      {!isBgError && (
        <Box className={clsx(styles.bgWrapper, bgWrapper)}>
          <img
            className={styles.bgImage}
            alt="bg"
            src={`/images/page404/${
              isDesktop ? '404_bg.png' : '404_bg_mob.png'
            }`}
            onError={() => setIsBgError(true)}
          />
        </Box>
      )}
      <Box
        justify="center"
        align="center"
        direction="column"
        className={styles.wrapperContent}
      >
        <AText
          className={styles.subText}
          align="center"
          breed="R"
          color="txt_color_1"
        >
          {t('404page.pageNotFoundSubtext')}
        </AText>
        <AText
          className={styles.text}
          align="center"
          breed="BU"
          color="txt_color_1"
        >
          {t('404page.pageNotFound')}
        </AText>
        {!isDesktop && (
          <Box className={styles.rayWrapper}>
            {!is404ImgError && (
              <img
                className={clsx(styles.ray, ray)}
                alt="ray"
                src="/images/page404/404_page.svg"
                onError={() => setIs404ImgError(true)}
              />
            )}
            {!isRayImgError && (
              <img
                className={clsx(styles.rayDecor)}
                alt="ray"
                src="/images/page404/404_ray_decor_mob.png"
                onError={() => setIsRayImgError(true)}
              />
            )}
          </Box>
        )}
        <Button
          className={styles.homeButton}
          component={LocalizedLink}
          actionType="color1"
          size="xl"
        >
          {t('404page.home')}
        </Button>
      </Box>

      <Box className={styles.bottomContainer}>
        {isDesktop && (
          <Box className={styles.rayWrapper}>
            {!is404ImgError && (
              <img
                className={clsx(styles.ray, ray)}
                alt="ray"
                src={`/images/page404/${imageCode}_page.svg`}
                onError={() => setIs404ImgError(true)}
              />
            )}
            {!isRayImgError && (
              <img
                className={styles.rayDecor}
                alt="ray"
                src="/images/page404/404_ray_decor.png"
                onError={() => setIsRayImgError(true)}
              />
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};
