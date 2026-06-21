import { useCallback, useState } from 'react';
import clsx from 'clsx';
import { get } from 'lodash-es';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { Amount } from '@namespace/common';
import { DEMO_MODE } from '@namespace/games';
import {
  getLocalStorageValue,
  LOCAL_STORAGE_KEYS,
  SESSION_STORAGE_KEYS,
  setLocalStorageValue,
  setSessionStorageValue
} from '@namespace/helpers';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  useAddSearchParams,
  useMatchPath,
  useSearchParams
} from '@namespace/router';
import { useDefineDepositPath } from '@namespace/user';
import {
  useActiveWalletFields,
  useIsFreeToPlayUser,
  useIsLoggedIn,
  useUserInfoLoaded,
  useUserStore
} from '@namespace/user/src/store';
import WagerBonusesPopup from './components/WagerBonusesPopup';

import styles from './index.module.css';

const QUICK_DEPOSIT_POPUP = 'quickDeposit';

const DepositButton = ({
  id,
  customDepositPath,
  place = 'header-deposit',
  isIconOnly = false,
  classNames = {},
  isQuickDepositMode = false,
  ...rest
}) => {
  const { t, c } = useI18n();
  const [isOpenWagerBonusesPopup, setIsOpenWagerBonusesPopup] = useState(false);
  const { depositButton = '', amountSection } = classNames;
  const { playMode = DEMO_MODE } = useSearchParams();
  const [blurAmount, setBlurAmount] = useState(
    getLocalStorageValue(LOCAL_STORAGE_KEYS.BLUR_AMOUNT)
  );
  const onSetBlurAmount = () => {
    setBlurAmount(!blurAmount);
    setLocalStorageValue(LOCAL_STORAGE_KEYS.BLUR_AMOUNT, !blurAmount);
  };
  const depositPath = useDefineDepositPath();
  const addSearchParams = useAddSearchParams();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { userInfoLoaded } = useUserInfoLoaded();

  const limits = useUserStore('limits');
  const gameActivity = get(limits, 'gameActivity[0].availableAmount', null);
  const isGameDurationOver = gameActivity <= 0;

  const isLoggedIn = useIsLoggedIn();
  const { deposit = 0, currency = null } = useActiveWalletFields([
    'deposit',
    'currency'
  ]);

  const isUnavailableToPlay = !isFreeToPlayUser && isLoggedIn && userInfoLoaded;

  const isShowQuickDepositButton =
    !isUnavailableToPlay && isQuickDepositMode && !isGameDurationOver;

  const { pathname = '' } = useMatchPath(
    ['/casino/show-game/:provider/:gameCode/*'],
    {
      isReturnFullMatch: true
    }
  );

  const handleBoxClick = useCallback(() => {
    logAction(LOG_ACTIONS.DEPOSIT_CLICK_HEADER);
  }, []);
  const setReturnPath = () => {
    if (pathname) {
      setSessionStorageValue(SESSION_STORAGE_KEYS.PLAYED_GAME_PATH_BASE, {
        returnPath: `${pathname}?playMode=${playMode}`,
        expires: new Date().getTime() + 5 * 60 * 60 * 1000
      });
    }
  };

  const buttonProps = {
    ...(isShowQuickDepositButton
      ? {
          component: 'button',
          onClick: () => {
            addSearchParams({ popup: QUICK_DEPOSIT_POPUP });
          }
        }
      : {
          component: LocalizedLink,
          to: customDepositPath || depositPath,
          onClick: setReturnPath
        }),
    size: 'xl',
    actionType: 'color1',
    intent: 'primary',
    className: clsx([styles.depositButton, depositButton]),
    ...rest
  };

  return (
    <Box>
      {!isIconOnly && (
        <Box
          className={clsx([
            styles.amountSection,
            amountSection,
            !isOpenWagerBonusesPopup &&
              styles.amountSectionWagerBonusesPopupClosed
          ])}
        >
          <Box className={styles.changeBlurIcon} onClick={onSetBlurAmount}>
            <Icon
              name={
                blurAmount ? 'icons/general/eye' : 'icons/general/no_preview'
              }
              size="s"
              color="header_balance_txt"
            />
          </Box>
          <Amount
            amount={`${c.formatCurrency(deposit)} ${currency || ''}`}
            noFormattedAmount={deposit}
            convertedAmountColor="header_balance_txt"
            className={clsx([blurAmount && styles.blurAmount, styles.amount])}
            currentAmountColor="header_balance_txt"
            currentAmountBreed="R"
            currentCurrencyBreed="R"
            currentAmountSize="m"
            disabledSeparator={true}
            additionalFormatting={true}
            data-role="user-balance-header"
            currencyToSymbol={true}
          />
          <WagerBonusesPopup
            isOpen={isOpenWagerBonusesPopup}
            setIsOpen={setIsOpenWagerBonusesPopup}
            blurAmount={blurAmount}
          />
          <Box className={styles.backBg} />
        </Box>
      )}

      <Box
        data-role={`${place}-depositButton`}
        className={clsx([styles.buttonWrapper, styles.wrapper])}
        onClick={handleBoxClick}
      >
        <Button {...buttonProps}>
          <Box align="center">
            <Icon
              name="icons/general/wallet"
              size="m"
              className={clsx([
                styles.walletIcon,
                isIconOnly && styles.walletIconNoMargin
              ])}
            />
            {!isIconOnly && (
              <AText className={styles.depositButtonText} breed="BU" size="m">
                {t('personalOffice.deposit')}
              </AText>
            )}
          </Box>
        </Button>
      </Box>
    </Box>
  );
};

export default DepositButton;
