import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useHead } from '@namespace/common';
import { LocalizedLink, useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type ErrorPageProps = {
  errorCode?: string;
  classNames?: {
    pageWrapper?: string;
    starsWrapper?: string;
    ray?: string;
  };
};

export const ErrorPage = ({
  errorCode = '',
  classNames = {}
}: ErrorPageProps) => {
  const { t } = useI18n();
  const renderStars = () => {
    const stars = [];
    for (let s = 0; s < 3; ++s) {
      const starGroup = [];
      for (let i = 0; i < 200; ++i) {
        const cx = `${Math.round(Math.random() * 10000) / 100}%`;
        const cy = `${Math.round(Math.random() * 10000) / 100}%`;
        const r = Math.round((Math.random() + 0.5) * 10) / 10;
        starGroup.push(
          <circle key={i} cx={cx} cy={cy} r={r} className={styles.star} />
        );
      }
      stars.push(
        <svg
          key={s}
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          className={styles.stars}
        >
          {starGroup}
        </svg>
      );
    }
    return stars;
  };

  const { pageWrapper = '', starsWrapper = '', ray = '' } = classNames;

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
      <Box
        justify="center"
        align="center"
        direction="column"
        className={styles.wrapperContent}
        gap="l"
      >
        <AText
          className={styles.text}
          align="center"
          breed="BU"
          color="txt_color_4"
        >
          {t('404page.pageNotFound.casinoua')}
        </AText>
        <Button
          className={styles.homeButton}
          component={LocalizedLink}
          actionType="color4"
          size="l"
          isNextButton={true}
        >
          {t('404page.home.casinoua')}
        </Button>
      </Box>
      <Box className={clsx(styles.starsWrapper, starsWrapper)}>
        {renderStars()}
      </Box>
      <img
        className={clsx(styles.ray, ray)}
        alt="ray"
        src="/images/page404/404_page.png"
      />
    </Box>
  );
};
