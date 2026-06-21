import { useCallback } from 'react';
import { get, isEmpty } from 'lodash-es';
import { Box } from '@alf/uikit';
import {
  callGtmEvent,
  GTM_EVENT,
  LOG_ACTIONS,
  logAction,
  useLogAmplitude
} from '@namespace/analytics';
import { useGeneralRoutes, useSiteSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useEnter } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import {
  useGetCurrentBalance,
  useLudomanInVerification
} from '@namespace/user';
import { useIsFreeToPlayUser } from '@namespace/user/src/store';
import {
  IS_WIDGET,
  POST_MESSAGE_TYPES,
  usePostMessage
} from '@namespace/widget';
import {
  BET_TYPES_KEYS,
  VIP_BETSLIP_CARD_CHANGED,
  VIP_BETSLIP_STATUS_TRADING
} from '../../../../../../constants';
import {
  betslipActions,
  useBasketFields,
  useBetsChooseCount,
  useBetslipStore,
  useBetslipSyncParams,
  useBetsOutcomeIds,
  useNonBonusBetsCount
} from '../../../../../../store';
import {
  betslipLsStoreActions,
  useBetslipLsStore
} from '../../../../../../storeLs';
import PreOrderButton from '../../../PreOrderButton';
import AcceptChange from '../AcceptChange';
import { AcceptButton } from './components/AcceptButton';
import { AcceptCoefButton } from './components/AcceptCoefButton';
import { ActionButton } from './components/ActionButton';
import { MainButtonTitle } from './components/MainButtonTitle';
import { PlaceBetButton } from './components/PlaceBetButton';
import { useButtonUserState } from './hooks/useButtonUserState';

import styles from './index.module.css';

const { UPDATE_DISTANCE } = POST_MESSAGE_TYPES;
const { SET_BET_IS_REPEATED } = betslipLsStoreActions;
const {
  SET_STORE_ACCEPT,
  MAKE_BET,
  CLEAN_STORE,
  PUSH_VIP_STAKE,
  FETCH_STORE,
  ACCEPT_BETSLIP
} = betslipActions;

const Buttons = ({
  isAlwaysVip,
  betDoubleConfirmation,
  isPreorderOnly,
  inputRef = false,
  showTaxesBlock = false,
  matchIdArray = [],
  mappedVariants = [],
  currentBetslip,
  withBonus = false,
  isBlockedShortRegister = true,
  isBlockedUnverified = false
}) => {
  const logAmplitude = useLogAmplitude();
  const { push } = useHistory();
  const {
    profilePage,
    wallets,
    profileDocuments,
    cyberSport,
    gameLauncher,
    gamePreview,
    casinoLobby,
    pinnacle
  } = useGeneralRoutes();

  const {
    userId,
    verified,
    isLoggedIn,
    isNotVerified,
    isDefaultRegisteredUser,
    isNeedSetupLimits
  } = useButtonUserState();

  const { t } = useI18n();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const {
    errors,
    basketErrors,
    isCoefChanged,
    isProcessing,
    isDone,
    needsAccept,
    isSettingsOpen,
    isOneClickBet,
    isValidatingAmount
  } = useBetslipStore([
    'bets',
    'errors',
    'basketErrors',
    'isCoefChanged',
    'isProcessing',
    'isDone',
    'needsAccept',
    'isSettingsOpen',
    'isOneClickBet',
    'isValidatingAmount'
  ]);
  const deposit = useGetCurrentBalance();
  const { isDesktop, pageType } = useDeviceStore();
  const { postMessage } = usePostMessage();
  const syncParams = useBetslipSyncParams();
  const { showNotification: showLudomanNotification } =
    useLudomanInVerification();
  const siteSettings = useSiteSettings();
  const betSlipConfig = get(siteSettings, 'sports', {});
  const { betslip = {} } = betSlipConfig;
  const { showBetslipErrors = true } = betslip;
  const isBetRepeated = useBetslipLsStore('isBetRepeated');
  const {
    freerisk_used: freeRiskUsed = false,
    bet_sum_in: betSumIn,
    bet_sum_out: possibleWin,
    sum_out_taxes: sumOutTaxes,
    max_bet: maxBet,
    currency,
    type,
    bet,
    coef,
    error = [],
    count_items: countItems,
    count_variants: countVariants,
    vip: isVip,
    time_stamp: timestamp
  } = useBasketFields([
    'freerisk_used',
    'bet_sum_in',
    'bet_sum_out',
    'sum_out_taxes',
    'max_bet',
    'currency',
    'type',
    'bet',
    'coef',
    'error',
    'count_items',
    'count_variants',
    'vip',
    'time_stamp'
  ]);

  const outcomeIds = useBetsOutcomeIds();
  const chooseBetsCount = useBetsChooseCount();
  const nonBonusBetsCount = useNonBonusBetsCount();
  const accountedBasketErrors = isAlwaysVip
    ? basketErrors.errors?.filter((err) => err.c !== VIP_BETSLIP_CARD_CHANGED)
    : basketErrors.errors;
  const isPlaceBetValid =
    isEmpty(errors) &&
    isEmpty(accountedBasketErrors) &&
    Boolean(betSumIn) &&
    chooseBetsCount;

  const onSuccess = useCallback(() => {
    postMessage(UPDATE_DISTANCE, { isDesktop });
  }, [postMessage, isDesktop, pageType]);

  const placeBetHandler = useCallback(async () => {
    showLudomanNotification();

    if (!isProcessing && !isDone && isFreeToPlayUser) {
      logAmplitude({
        actionName: LOG_ACTIONS.SPORTS_BOOK_BET_PLACE,
        attributes: {
          bet_type: BET_TYPES_KEYS[type],
          bet_amount: bet,
          one_click_bet: isOneClickBet,
          markets_count: nonBonusBetsCount,
          max_bet: maxBet === bet,
          vip_bet: isVip
        }
      });
      if (isAlwaysVip && isVip) {
        await PUSH_VIP_STAKE(syncParams);
        onSuccess();
        FETCH_STORE();
      } else if (Number(inputRef.current.value) === Number(bet)) {
        MAKE_BET(syncParams)
          .then(() => {
            onSuccess();
            SET_BET_IS_REPEATED(false);
            if (!showBetslipErrors) {
              CLEAN_STORE();
            }

            if (isBetRepeated) {
              logAction(LOG_ACTIONS.PLACE_REPEAT_BET, {
                message: 'The "repeated" bet is successfully placed',
                user_id: userId,
                bet_amount: betSumIn,
                time: timestamp
              });
            }

            logAction(LOG_ACTIONS.PROTECTION_BET_PLACE_BET, {
              message: 'Place a bet',
              bet
            });

            // click on btn bet
            callGtmEvent(GTM_EVENT.PLACE_BET, {
              event_category: 'Betslip',
              event_label: BET_TYPES_KEYS[type] || type
            });
            logAction(LOG_ACTIONS.BET_ATTEMPT, {
              matchId: matchIdArray,
              betType: `${BET_TYPES_KEYS[type]} || ${
                freeRiskUsed ? 'Freebet' : 'Not freebet'
              }`,
              outcomeIds,
              oneClickBet: isOneClickBet,
              sumBet: bet,
              outcome:
                Number(coef.toFixed(2)) ||
                `${
                  countVariants
                    ? `${countVariants}/${countItems}`
                    : mappedVariants
                }`,
              ...(withBonus && { withExpressBonus: true }),
              ...(currentBetslip && { betslipTab: currentBetslip })
            });
          })
          .catch((e) => {
            console.warn(e);
          });
      }
    }
  }, [
    isProcessing,
    isDone,
    isFreeToPlayUser,
    isAlwaysVip,
    isVip,
    inputRef,
    bet,
    userId,
    betSumIn,
    timestamp,
    syncParams,
    PUSH_VIP_STAKE,
    outcomeIds,
    isOneClickBet,
    onSuccess,
    FETCH_STORE,
    MAKE_BET,
    type,
    matchIdArray,
    freeRiskUsed,
    coef,
    countVariants,
    countItems,
    withBonus,
    currency,
    onSuccess,
    showLudomanNotification,
    CLEAN_STORE
  ]);

  const enterButtonHandler = useCallback(() => {
    const isPreventConfig = !isPlaceBetValid || !isFreeToPlayUser;

    if (isPreorderOnly || isCoefChanged || isPreventConfig || isSettingsOpen) {
      return;
    }

    if (error.length) {
      const errorKey = error[0].c;
      if (errorKey === VIP_BETSLIP_STATUS_TRADING) {
        if (betDoubleConfirmation && needsAccept) {
          ACCEPT_BETSLIP();
        }
        return;
      }
    }

    if (betDoubleConfirmation && needsAccept) {
      ACCEPT_BETSLIP();

      return;
    }

    placeBetHandler();
  }, [
    isPreorderOnly,
    isPlaceBetValid,
    isFreeToPlayUser,
    isSettingsOpen,
    error,
    isCoefChanged,
    betDoubleConfirmation,
    needsAccept,
    ACCEPT_BETSLIP,
    placeBetHandler
  ]);

  useEnter(enterButtonHandler);

  const handleActionButtonClick = useCallback(
    (actionType) => {
      logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_BUTTON_CLICK,
        attributes: {
          entry_point: 'betslip',
          verified: !isNotVerified,
          deposit_limits_set: !isNeedSetupLimits
        },
        isMatchPath: true,
        additionalRoutes: {
          cybersport: cyberSport,
          games: [gameLauncher, gamePreview, casinoLobby, pinnacle]
        }
      });

      switch (actionType) {
        case 'deposit':
          push(wallets);
          break;
        case 'profile':
          push(profilePage);
          break;
        case 'documents':
          push(profileDocuments);
          break;
        default:
          break;
      }
    },
    [
      isNeedSetupLimits,
      isNotVerified,
      logAmplitude,
      push,
      wallets,
      profileDocuments,
      profilePage
    ]
  );

  const disabledButton =
    isValidatingAmount ||
    !isPlaceBetValid ||
    !isFreeToPlayUser ||
    isSettingsOpen;

  const mainButtonTitle = (
    <MainButtonTitle
      bet={bet}
      currency={currency}
      sumOutTaxes={sumOutTaxes}
      possibleWin={possibleWin}
      isProcessing={isProcessing}
      showTaxes={showTaxesBlock}
    />
  );

  if (isPreorderOnly) {
    return <PreOrderButton isPreorderOnly={true} />;
  }

  if (isLoggedIn && !IS_WIDGET && deposit !== null) {
    let button;

    if (!Number(deposit) || bet > Number(deposit)) {
      button = {
        text: t('web.betslip.button.deposit'),
        onClick: () => handleActionButtonClick('deposit')
      };
    } else if (isDefaultRegisteredUser && isBlockedShortRegister) {
      button = {
        text: t('web.betslip.button.addpersonaldata'),
        onClick: () => handleActionButtonClick('profile')
      };
    } else if (!verified && isBlockedUnverified) {
      button = {
        text: t('web.betslip.button.addpersonaldata'),
        onClick: () => handleActionButtonClick('documents')
      };
    }

    if (button) {
      return (
        <ActionButton
          text={button.text}
          currency={currency}
          possibleWin={possibleWin}
          handleClick={button.onClick}
          isPreorderOnly={isPreorderOnly}
          isSettingsOpen={isSettingsOpen}
        />
      );
    }
  }

  if (error.length) {
    const errorKey = error[0].c;
    if (errorKey === VIP_BETSLIP_STATUS_TRADING) {
      return (
        <AcceptChange
          showAccept={betDoubleConfirmation && needsAccept}
          handleAccept={ACCEPT_BETSLIP}
        />
      );
    }
  }

  const buttonAcceptCoef = isCoefChanged && (
    <AcceptCoefButton
      handleAccept={SET_STORE_ACCEPT}
      isSettingsOpen={isSettingsOpen}
      isFreeToPlayUser={isFreeToPlayUser}
    />
  );

  const buttonAccept = betDoubleConfirmation && needsAccept && (
    <AcceptButton
      freeRiskUsed={freeRiskUsed}
      handleAccept={ACCEPT_BETSLIP}
      disabledButton={disabledButton}
    />
  );

  const buttonPlaceBet = (
    <PlaceBetButton
      possibleWin={possibleWin}
      isProcessing={isProcessing}
      disabledButton={disabledButton}
      placeBetHandler={placeBetHandler}
      mainButtonTitle={mainButtonTitle}
    />
  );

  return (
    <Box className={styles.buttons}>
      <PreOrderButton isPreorderOnly={isPreorderOnly} />
      {buttonAcceptCoef || buttonAccept || buttonPlaceBet}
    </Box>
  );
};

export default Buttons;
