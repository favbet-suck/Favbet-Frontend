import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import { COMPONENTS_TYPES } from '@namespace/cms';
import {
  BOTTOM_NAV_MENU_HEIGHT,
  useFixScroll,
  useIsNavMenuVisible
} from '@namespace/common';
import { useActiveCookieManagementNotification } from '@namespace/cookie-management';
import { useDeviceStore } from '@namespace/device';
import { usePrevious } from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useThemeComponents } from '@namespace/themes';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { POST_MESSAGE_TYPES, usePostMessage } from '@namespace/widget';
import { BetSlipTabs } from '../../common/BetSlipTabs';
import { MULTIBETSLIP_LABELS } from '../../constants';
import useBetSlipConfig from '../../hooks/useBetSlipConfig';
import useBetSlipFastBet from '../../hooks/useBetSlipFastBet';
import useBetSlipInIframe from '../../hooks/useBetSlipInIframe';
import { betslipActions, useBetslipStore } from '../../store';
import { useBetslipLsStore } from '../../storeLs';
import BetSlip from '../BetSlip';
import { FastBetHeader } from './components/FastBetHeader';
import { InfoBox } from './InfoBox';

import styles from './index.module.css';

const { SHOW_BETSLIP_INFO_BOX } = POST_MESSAGE_TYPES;
const { SET_BETSLIP_OPEN, OPEN_BETSLIP_SETTINGS } = betslipActions;

const BetSlipGlobal = () => {
  const containerRef = useRef(null);
  const cookieNotificationRef = useRef(
    document.getElementById('cookieNotification')
  );
  const isLoggedIn = useIsLoggedIn();
  const {
    bets = [],
    fastBet,
    isOpen: isBetSlipOpen = false,
    isSettingsOpen,
    isBetSlipTabOpen
  } = useBetslipStore([
    'bets',
    'fastBet',
    'isOpen',
    'isSettingsOpen',
    'isBetSlipTabOpen'
  ]);
  const { tabsConfig, betslip: betSlipConfig = {} } = useBetSlipConfig();
  const { pathname, search } = useLocation();
  const prevPathname = usePrevious(pathname + search);
  const { isDesktop } = useDeviceStore();
  const { FastBetSlip = BetSlip } = useThemeComponents();

  const activeCookieManagementNotification =
    useActiveCookieManagementNotification();
  const {
    multiBetslipCount,
    disableFastBet = false,
    isShowOneClickBetLayout = false
  } = betSlipConfig || {};
  const nonEmptyBaskets = useBetslipLsStore('nonEmptyBaskets');
  const currentBetslip = useBetslipLsStore('basketNumber');
  const betsLength = bets?.length;
  const previousBetsLength = usePrevious(betsLength);
  const betInfoWrapperRef = useRef(null);
  const hideInfoBox =
    isBetSlipOpen ||
    (!bets.length &&
      !(Number(multiBetslipCount) > 1 && !isEmpty(nonEmptyBaskets)));
  const {
    style,
    infoBoxHidden = false,
    betslipMaxHeight
  } = useBetSlipInIframe(betInfoWrapperRef);
  const isNavMenuVisible = useIsNavMenuVisible();
  const [
    positionRelativelyCookieManagementNotification,
    setPositionRelativelyCookieManagementNotification
  ] = useState(
    cookieNotificationRef
      ? cookieNotificationRef.current?.getBoundingClientRect()?.height
      : 0
  );
  const settingsIconColor =
    isSettingsOpen && !isDesktop
      ? 'btn_primary_bg_color_1'
      : 'btn_primary_bg_color_5';

  useEffect(() => {
    cookieNotificationRef.current =
      document.getElementById('cookieNotification');

    const cookieNotificationHeight =
      cookieNotificationRef.current?.getBoundingClientRect()?.height || 0;
    setPositionRelativelyCookieManagementNotification(
      isNavMenuVisible
        ? cookieNotificationHeight + BOTTOM_NAV_MENU_HEIGHT
        : cookieNotificationHeight
    );
  }, [
    activeCookieManagementNotification,
    cookieNotificationRef.current?.clientHeight,
    isNavMenuVisible
  ]);

  useFixScroll(COMPONENTS_TYPES.BET_SLIP, containerRef, isBetSlipOpen);

  useEffect(() => {
    if (
      (previousBetsLength !== betsLength && !betsLength) ||
      (prevPathname && prevPathname !== pathname + search)
    ) {
      SET_BETSLIP_OPEN(false);
    }
  }, [
    SET_BETSLIP_OPEN,
    betsLength,
    previousBetsLength,
    pathname,
    prevPathname,
    search
  ]);

  useBetSlipFastBet({
    isBetSlipOpen,
    setBetSlipOpen: SET_BETSLIP_OPEN,
    disableFastBet
  });
  const { postMessage } = usePostMessage();

  const onCloseBetslip = useCallback(() => {
    postMessage(SHOW_BETSLIP_INFO_BOX, '');
    OPEN_BETSLIP_SETTINGS(false);
    SET_BETSLIP_OPEN(false);
  }, [OPEN_BETSLIP_SETTINGS, SET_BETSLIP_OPEN, postMessage]);

  const bottomPosition =
    activeCookieManagementNotification &&
    (!isBetSlipOpen || (isBetSlipOpen && fastBet))
      ? `${positionRelativelyCookieManagementNotification}px`
      : null;

  return (
    <div ref={fastBet && isShowOneClickBetLayout ? containerRef : undefined}>
      <div
        style={{
          bottom: `${
            activeCookieManagementNotification &&
            (!isBetSlipOpen || (isBetSlipOpen && fastBet))
              ? `${positionRelativelyCookieManagementNotification}px`
              : 'var(--bottom-padding)'
          }`
        }}
        className={clsx([
          styles.infoBox,
          (hideInfoBox || infoBoxHidden) && styles.hideInfoBox
        ])}
        onClick={() => SET_BETSLIP_OPEN(true)}
        data-role="betslip-global"
      >
        <InfoBox
          showMultiBetslipLabels={Number(multiBetslipCount) > 1}
          labels={MULTIBETSLIP_LABELS}
          active={currentBetslip}
        />
      </div>
      {isBetSlipOpen && (!fastBet || isShowOneClickBetLayout) && (
        <div
          data-role="betslip-overlay"
          className={styles.overlay}
          onClick={onCloseBetslip}
        />
      )}
      <div
        ref={betInfoWrapperRef}
        data-role={`betslip-container${isBetSlipOpen ? '-open' : ''}`}
        style={{
          ...style,
          ...(bottomPosition ? { bottom: bottomPosition } : {})
        }}
        className={clsx([
          styles.betInfoWrapper,
          isBetSlipOpen && styles.showBetInfoWrapper,
          fastBet && styles.showBetInfoWrapperFastBet,
          fastBet &&
            activeCookieManagementNotification &&
            styles.belowPositioning,
          isNavMenuVisible && styles.navMenuVisible
        ])}
      >
        <Box
          direction="column"
          className={styles.container}
          style={betslipMaxHeight ? { maxHeight: betslipMaxHeight } : undefined}
        >
          {!fastBet && (
            <Box>
              {isLoggedIn && (
                <Box
                  justify="center"
                  align="center"
                  onClick={() =>
                    isBetSlipTabOpen && OPEN_BETSLIP_SETTINGS(!isSettingsOpen)
                  }
                  className={clsx([styles.iconWrapper, styles.settingsIcon])}
                  data-role="betslip-header-settings"
                >
                  <Icon
                    name="icons/general/state/settings"
                    size="s"
                    color={
                      isBetSlipTabOpen
                        ? settingsIconColor
                        : 'btn_close_dark_color'
                    }
                  />
                </Box>
              )}
              <Box
                justify="center"
                align="center"
                onClick={onCloseBetslip}
                className={styles.iconWrapper}
                data-role="betslip-header-arrow-down"
              >
                <Icon
                  name="icons/general/nav/arrow-down"
                  size="s"
                  color="btn_primary_bg_color_5"
                />
              </Box>
            </Box>
          )}
          {fastBet ? (
            <Box direction="column" ref={containerRef}>
              <FastBetHeader />
              <FastBetSlip
                config={betSlipConfig}
                isBetSlipOpen={isBetSlipOpen}
              />
            </Box>
          ) : (
            <BetSlipTabs config={tabsConfig} ref={containerRef} />
          )}
        </Box>
      </div>
    </div>
  );
};

export default BetSlipGlobal;
