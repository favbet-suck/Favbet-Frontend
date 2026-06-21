import { Fragment, ReactElement, useEffect } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useBetsCount } from '@namespace/betslip/src/store';
import { COMPONENTS_TYPES } from '@namespace/cms';
import { useIsComponentOnPage, useIsNavMenuVisible } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { Icon } from '@namespace/icons2';
import { useNativeAppStore } from '@namespace/native-app';
import { HTMLSnippet } from '@namespace/snippets';
import { useBannerView } from './useBannerView';

import styles from './index.module.css';

type NotificationBannerProps = {
  snippetId: string;
  expires?: number;
  customStyle?:
    | {
        notification?: string;
      }
    | string;
  onClose?: () => void;
  colorCloseBtn?: string;
  closeIconClass?: string;
  iconPositionClass?: string;
  overlayClass?: string;
  iconName?: string;
};

const NotificationBanner = ({
  snippetId,
  expires = 365,
  customStyle = '',
  onClose,
  colorCloseBtn = '',
  closeIconClass = '',
  iconPositionClass = '',
  overlayClass,
  iconName = 'icons/general/action/close'
}: NotificationBannerProps): ReactElement | null => {
  const { isDesktop } = useDeviceStore();
  const betsCount = useBetsCount();
  const isBetSlipEnabled = useIsComponentOnPage(
    COMPONENTS_TYPES.BET_SLIP_GLOBAL
  );
  const isBetSlipVisible = !isDesktop && isBetSlipEnabled && betsCount;
  const navMenuVisible = useIsNavMenuVisible();

  const {
    isNativeApp,
    nativeAppConfig: { popupVisibility }
  } = useNativeAppStore();

  const { isShowBanner, setViewed } = useBannerView(snippetId, expires);

  const notificationPosition =
    typeof customStyle === 'object' && customStyle?.notification
      ? customStyle.notification
      : styles.notification;

  useEffect(() => {
    if (overlayClass && isShowBanner && !isNativeApp) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [overlayClass, isShowBanner, isNativeApp]);

  const Wrapper = overlayClass ? Box : Fragment;
  const wrapperProps = overlayClass ? { className: overlayClass } : {};

  if (snippetId && isShowBanner && popupVisibility) {
    return (
      <Wrapper {...wrapperProps}>
        <Box
          align="center"
          style={{ bottom: navMenuVisible ? '56px' : '0px' }}
          className={clsx([
            styles.notification,
            navMenuVisible && isBetSlipVisible && styles.withBetSlip,
            notificationPosition
          ])}
        >
          <Box align="center" className={styles.content}>
            <HTMLSnippet snippetId={snippetId} className={styles.htmlSnippet} />
          </Box>
          <Box
            onClick={onClose || setViewed}
            data-testid="close-button"
            className={clsx([styles.closeButton, iconPositionClass])}
          >
            <Icon
              className={closeIconClass}
              color={colorCloseBtn || 'btn_close_light_color'}
              size="s"
              name={iconName}
            />
          </Box>
        </Box>
      </Wrapper>
    );
  }

  return null;
};

export default NotificationBanner;
