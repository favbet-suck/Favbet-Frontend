import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, useOnClickOutside } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useFiatAmountFormatter } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  SESSION_STORAGE_KEYS,
  setLocalStorageValue,
  setSessionStorageValue
} from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useMatchPath } from '@namespace/router';
import {
  useDefineDepositPath,
  useGetCurrentBalance,
  useLudomanInVerification
} from '@namespace/user';
import { useActiveWalletFields } from '@namespace/user/src/store';

import styles from './index.module.css';

const DepositButton = ({
  id,
  customDepositPath,
  place = 'header-deposit',
  isIconOnly = false,
  classNames = {},
  ...rest
}) => {
  const { t } = useI18n();
  const [isOpenPopup, setIsOpenPopup] = useState(false);
  const { isDesktop } = useDeviceStore();
  const { depositButton = '', amountSection } = classNames;

  const [blurAmount, setBlurAmount] = useState(
    getLocalStorageValue(LOCAL_STORAGE_KEYS.BLUR_AMOUNT)
  );
  const onSetBlurAmount = () => {
    setBlurAmount(!blurAmount);
    setLocalStorageValue(LOCAL_STORAGE_KEYS.BLUR_AMOUNT, !blurAmount);
  };

  const { currency } = useActiveWalletFields(['currency']);

  const { fiatFormatter } = useFiatAmountFormatter();

  const depositPath = useDefineDepositPath();
  const { showNotification: showLudomanNotification } =
    useLudomanInVerification();

  const { pathname = '' } = useMatchPath(
    ['/casino/show-game/:provider/:gameCode/*'],
    {
      isReturnFullMatch: true
    }
  );

  const currentBalance = useGetCurrentBalance();
  const containerRef = useRef(null);
  const buttonRef = useRef(null);

  const handleBoxClick = useCallback(() => {
    showLudomanNotification();
    logAction(LOG_ACTIONS.DEPOSIT_CLICK_HEADER);
  }, [showLudomanNotification]);
  const setReturnPath = () => {
    if (pathname) {
      setSessionStorageValue(SESSION_STORAGE_KEYS.PLAYED_GAME_PATH_BASE, {
        returnPath: `${pathname}`,
        expires: new Date().getTime() + 5 * 60 * 60 * 1000
      });
    }
  };

  useEffect(() => {
    if (isOpenPopup && !isDesktop) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpenPopup, isDesktop]);

  const buttonProps = {
    component: LocalizedLink,
    size: 'l',
    to: customDepositPath || depositPath,
    onClick: setReturnPath,
    actionType: 'color1',
    customIconSize: !isDesktop ? 'l' : 's',
    intent: 'primary',
    className: clsx([styles.depositButton, depositButton]),
    iconOnly: !isDesktop,
    ...rest
  };

  const hidePopup = useCallback(() => {
    setIsOpenPopup(false);
  }, []);

  useOnClickOutside(hidePopup, containerRef, buttonRef);

  return (
    <Box>
      {!isIconOnly && (
        <Box
          ref={buttonRef}
          className={clsx([styles.amountSection, amountSection])}
          onClick={() => setIsOpenPopup((prev) => !prev)}
        >
          <Box className={styles.changeBlurIcon} onClick={onSetBlurAmount}>
            <Icon
              name={
                blurAmount ? 'icons/general/eye' : 'icons/general/no_preview'
              }
              size="l"
              color="header_balance_txt"
            />
          </Box>
          <Box align="center" className={clsx(blurAmount && styles.blurAmount)}>
            <Box
              gap="xs"
              className={styles.balanceText}
              data-role="user-balance-header"
            >
              <AText color="header_balance_txt" size="m">
                {fiatFormatter(currentBalance)}
              </AText>
              <AText color="header_balance_txt" size="m">
                {currency}
              </AText>
            </Box>
          </Box>
          <Box className={styles.backBg} />
        </Box>
      )}

      <Box
        data-role={`${place}-depositButton`}
        className={`${styles.buttonWrapper}`}
        onClick={handleBoxClick}
      >
        <Button
          {...buttonProps}
          iconLeft={<Icon name="icons/general/item/wallet" />}
        >
          {!isIconOnly && t('personalOffice.deposit')}
        </Button>
      </Box>
    </Box>
  );
};

export default DepositButton;
