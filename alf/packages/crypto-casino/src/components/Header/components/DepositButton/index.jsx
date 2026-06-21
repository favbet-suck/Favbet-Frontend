import { useCallback, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, useOnClickOutside } from '@alf/uikit';
import {
  ACTION_LOCATIONS,
  LOG_ACTIONS,
  logAction,
  OPTIMOVE_EVENTS,
  useLogOptimove
} from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useFiatAmountFormatter } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import {
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { PAYMENT_TYPES } from '@namespace/payments-sw';
import { useMatchPath } from '@namespace/router';
import {
  useGetCurrentBalance,
  useIsCryptoRatesLoading,
  useLudomanInVerification
} from '@namespace/user';
import {
  useBettingCurrency,
  useFetchingWallets,
  userActions,
  useWalletCurrency
} from '@namespace/user/src/store';
import { useDefaultFiatCurrency } from '../../../../libs/payments/hooks';
import CurrencyPopup from './components/CurrencyPopup';

import styles from './index.module.css';

const { SET_FIAT_CURRENCY } = userActions;

const handleImageError = (e) => {
  e.target.src = `/minio/currencies/default-icon.svg`;
};

const DepositButton = ({
  id,
  customDepositPath,
  place = 'header-deposit',
  isIconOnly = false,
  classNames = {},
  withoutAmount = false,
  ...rest
}) => {
  const { t } = useI18n();
  const [isOpenPopup, setIsOpenPopup] = useState(false);
  const { isDesktop } = useDeviceStore();
  const { depositButton = '', amountSection } = classNames;
  const isProcessing = useIsCryptoRatesLoading();
  const { gamePreview, gameLauncher, deposit } = useGeneralRoutes();
  const { crypto = {} } = useOtherSettings();
  const { fiatCurrencies = [] } = crypto;
  const defaultCurrency = useDefaultFiatCurrency(PAYMENT_TYPES.DEPOSIT_FIAT);
  const logOptimove = useLogOptimove();

  const { fiatFormatter } = useFiatAmountFormatter();

  const { isWalletCurrencyLoading, isBettingCurrencyLoading } =
    useFetchingWallets();
  const isLoading =
    isProcessing || isWalletCurrencyLoading || isBettingCurrencyLoading;

  const { showNotification: showLudomanNotification } =
    useLudomanInVerification();

  const { pathname = '' } = useMatchPath(
    [
      `/casino${gamePreview}/:provider/:gameCode/*`,
      `/casino${gameLauncher}/:provider/:gameCode/*`
    ],
    {
      isReturnFullMatch: true
    }
  );

  const isOpenDisabled =
    !!pathname && !(pathname.includes(gamePreview) && !isDesktop);

  const walletCurrency = useWalletCurrency();
  const bettingCurrency = useBettingCurrency();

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

  const setDefaultCurrencyIfSelectedIsMissing = useCallback(
    async (oldCurrency) => {
      await SET_FIAT_CURRENCY({
        currency: defaultCurrency,
        walletType: PAYMENT_TYPES.DEPOSIT_FIAT
      });

      logOptimove(OPTIMOVE_EVENTS.GAMING_CURRENCY_SELECT, {
        new_currency: defaultCurrency,
        old_currency: oldCurrency
      });

      logAction(LOG_ACTIONS.GAMING_CURRENCY_SELECT, {
        new_currency: defaultCurrency,
        old_currency: oldCurrency
      });
    },
    [SET_FIAT_CURRENCY, defaultCurrency, logOptimove]
  );

  useEffect(() => {
    if (
      !isLoading &&
      fiatCurrencies.length &&
      bettingCurrency &&
      !fiatCurrencies.some((curr) => curr.currency === bettingCurrency)
    ) {
      setDefaultCurrencyIfSelectedIsMissing(bettingCurrency);
    }
  }, [
    isLoading,
    fiatCurrencies,
    bettingCurrency,
    setDefaultCurrencyIfSelectedIsMissing
  ]);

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
    to: `${deposit}?from=${
      isDesktop ? ACTION_LOCATIONS.HEADER_DESKTOP : ACTION_LOCATIONS.HEADER
    }`,
    onClick: setReturnPath,
    actionType: 'color1',
    customIconSize: !isDesktop ? 'l' : 's',
    intent: 'primary',
    className: clsx([styles.depositButton, depositButton]),
    iconOnly: !isDesktop,
    ...rest
  };

  const cryptoIcon = (
    <img
      src={`/minio/currencies/wallets/${walletCurrency}.svg`}
      alt=""
      color="header_balance_txt"
      className={styles.currencyIcon}
      onError={handleImageError}
    />
  );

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
          onClick={
            isOpenDisabled ? () => {} : () => setIsOpenPopup((prev) => !prev)
          }
        >
          {isLoading && <Box className={styles.loader} />}
          <Box
            align="center"
            padding="0 0 0 s"
            className={clsx([isLoading && styles.balanceContainer])}
          >
            {withoutAmount || isOpenDisabled ? (
              <>
                {cryptoIcon}
                <AText
                  size="m"
                  color="header_balance_txt"
                  className={styles.onlyCurrency}
                >
                  {bettingCurrency}
                </AText>
              </>
            ) : (
              <Box gap="xs" data-role="user-balance-header">
                {cryptoIcon}
                <AText color="header_balance_txt" size="m">
                  {fiatFormatter(currentBalance)}
                </AText>
                <AText color="header_balance_txt" size="m">
                  {bettingCurrency}
                </AText>
              </Box>
            )}
          </Box>
          {!isOpenDisabled && (
            <Box align="center" className={styles.icon}>
              <Icon
                size="s"
                name={`icons/general/${isOpenPopup ? 'up' : 'down'}`}
                color="header_balance_txt"
                data-role="currency-dropdown-icon"
              />
            </Box>
          )}
          <CurrencyPopup
            isOpen={isOpenPopup}
            containerRef={containerRef}
            onClose={hidePopup}
          />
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
