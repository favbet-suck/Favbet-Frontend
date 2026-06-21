import { useCallback, useContext, useEffect, useState } from 'react';
import { useMatch } from 'react-router';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import {
  PageContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useI18n, useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useHistory, useSearchParams } from '@namespace/router';
import { useIsNotAllowedSmarticoPage } from '../../hooks/useIsNotAllowedSmarticoPage';

import styles from './index.module.css';

export const SmarticoIcon = () => {
  const { t, language } = useI18n();
  const { push } = useHistory();
  const { pathname } = useLocation();
  const { isMobile } = useDeviceStore();
  const { page } = useContext(PageContext) as {
    page: { pageConfig?: { headerColorScheme?: string } };
  }; // TODO: remove types once TS will be added to PageContext
  const { pageConfig = {} } = page;
  const { headerColorScheme } = pageConfig;
  const { sFrame: smarticoFrame } = useSearchParams();
  const { restrictedAccess } = useGeneralRoutes();
  const isHeaderSecondary = headerColorScheme === 'secondary';
  const { smarticoWidgetSettings = {} } = useOtherSettings();
  const { smarticoLink, isSmarticoEnabled } = smarticoWidgetSettings;
  const logAmplitude = useLogAmplitude();
  const isSmarticoActive =
    !!useMatch(`/:lang${restrictedAccess}`) || !isEmpty(smarticoFrame);
  const isNotAllowedPage = useIsNotAllowedSmarticoPage();
  const [playAnimation, setPlayAnimation] = useState(false);

  useEffect(() => {
    const ANIMATION_DURATION = 4000;
    const ANIMATION_INTERVAL = 10000;

    setPlayAnimation(true);

    const initialResetTimer = setTimeout(() => {
      setPlayAnimation(false);
    }, ANIMATION_DURATION);

    const intervalTimer = setInterval(() => {
      setPlayAnimation(true);

      setTimeout(() => {
        setPlayAnimation(false);
      }, ANIMATION_DURATION);
    }, ANIMATION_INTERVAL);

    return () => {
      clearTimeout(initialResetTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  const onClickSmartico = useCallback(() => {
    logAmplitude({
      actionName: LOG_ACTIONS.SECTION_OPEN,
      attributes: { section_open: 'widget-smartico' }
    });

    push(`/${language}${pathname}${smarticoLink}`);
  }, [pathname, smarticoLink, language, push]);

  return (
    isSmarticoEnabled &&
    !isNotAllowedPage && (
      <>
        <Box
          className={styles.wrapper}
          align="center"
          justify="center"
          onClick={onClickSmartico}
          data-role="smartico-icon-header"
        >
          <Box
            className={clsx(
              isMobile && styles.animationBtn,
              isHeaderSecondary && styles.secondaryBackground,
              isSmarticoActive && styles.active
            )}
          >
            <Icon
              name="icons/general/action/smartico_darts"
              size={isMobile ? 'l' : 'xl'}
              color="state_info"
              className={clsx(
                styles.icon,
                playAnimation && styles.iconAnimated
              )}
            />
            <Icon
              name="icons/general/action/smartico_arrow"
              size={isMobile ? 's' : 'm'}
              color="state_info"
              className={clsx(
                styles.iconArrow,
                playAnimation && styles.arrowAnimated
              )}
            />
          </Box>
          {!isMobile && (
            <Box
              className={clsx(
                styles.animationBtn,
                isHeaderSecondary && styles.secondaryBackground,
                isSmarticoActive && styles.active
              )}
            >
              <AText
                breed="BU"
                size="m"
                color="smartico_txt_default"
                className={styles.title}
              >
                {t('web.header.widget.title')}
              </AText>
            </Box>
          )}
        </Box>
      </>
    )
  );
};
