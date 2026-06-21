import { useEffect, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { PrivateContent } from '@namespace/auth';
import { useOtherSettings, useSiteSettings } from '@namespace/cms';
import { useGetCurrencySymbol } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetCurrentBalance } from '@namespace/user';
import { useUserStore } from '@namespace/user/src/store';
import { IS_WIDGET } from '@namespace/widget';
import { BET_TYPES_KEYS, TYPE_CHANGES } from '../../../../constants';
import {
  betslipActions,
  useBasketFields,
  useBetslipStore
} from '../../../../store';
import NewCustomer from '../NewCustomer';
import PreOrderButtons from '../PreOrderButtons';
import { Statuses } from '../Statuses';
import AutoAccept from './components/AutoAccept';
import BetsList from './components/BetsList';
import Buttons from './components/Buttons';
import OneClickBet from './components/OneClickBet';
import OneClickButtons from './components/OneClickButtons';
import PredefinedAmounts from './components/PredefinedAmounts';
import PreOrder from './components/PreOrder';
import { Settings } from './components/Settings';
import Stake from './components/Stake';
import RiskFreeBet from './components/Stake/components/RiskFreeBet';
import SuccessButtons from './components/SuccessButtons';
import VipBet from './components/VipBet';
import { VipBetLabel } from './components/VipBetLabel';

import styles from './index.module.css';

const { SET_STORE_AMOUNT, OPEN_BETSLIP_TAB } = betslipActions;

const ActiveStep = ({
  isAuthenticationRequired,
  isShowCategoryName,
  isShowTournamentName,
  isConvertOutcomeName,
  isShowEventGroup,
  winAmountCalcType,
  presetBetAmountType,
  shouldCalculateCoef,
  hasSystemTypes,
  isNeedChangeBetType,
  isNewPresetCoefs,
  isShowBetterOddsButton,
  isNullifyStoreAmount,
  fastBetAmounts,
  isOneClickBetCondition,
  isAutoAccept,
  isShowPossibleBets,
  isLoggedIn,
  isShowRetainButton,
  isShowMaxButton,
  isShowClearTimeout,
  isShowDeleteInactiveButton,
  isMbn,
  errors,
  isVipBettingPropose,
  showTaxesBlock,
  isAlwaysVip,
  betDoubleConfirmation,
  isPreorderOnly = false,
  showPredefinedAmounts,
  defaultPredefinedAmounts,
  isEditableDefaultPredefinedAmounts,
  currentBetslip,
  isBlockedUnverified = false,
  isBlockedShortRegister = true
}) => {
  const getCurrencySymbol = useGetCurrencySymbol();
  const { isDesktop } = useDeviceStore();
  const { c } = useI18n();
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');
  const deposit = useGetCurrentBalance();
  const {
    isOneClickBet,
    isDone,
    isProcessing,
    isPreOrderDone,
    showPreorder,
    fastBet,
    isCoefChanged,
    bets,
    isVip,
    vipTime,
    isSettingsOpen
  } = useBetslipStore([
    'isOneClickBet',
    'isDone',
    'isProcessing',
    'isPreOrderDone',
    'showPreorder',
    'fastBet',
    'isCoefChanged',
    'bets',
    'isVip',
    'vipTime',
    'isSettingsOpen'
  ]);
  const {
    sports: {
      betslip: { isShowVipBet: isShowVipBetConfig }
    }
  } = useSiteSettings();
  const inputRef = useRef(null);
  const { isPreOrderEnable = true } = useOtherSettings();

  const {
    preorder,
    bet,
    bet_sum_in: betSumIn,
    currency,
    coef,
    max_bet: maxBet,
    type_changes: typeChanges = TYPE_CHANGES.ALL_WARNINGS,
    type,
    one_click: oneClick = false,
    count_items: countItems,
    count_variants: countVariants,
    freerisk_used: freeRiskUsed = false,
    variants,
    selected_variants: selectedVarians,
    vip_offer: vipOffer
  } = useBasketFields([
    'preorder',
    'bet',
    'bet_sum_in',
    'currency',
    'coef',
    'max_bet',
    'type_changes',
    'type',
    'one_click',
    'count_items',
    'count_variants',
    'freerisk_used',
    'variants',
    'selected_variants',
    'vip_offer'
  ]);
  const currencySymbol = getCurrencySymbol(currency);
  const isShowVipBet =
    (isVip || isAlwaysVip) && !isOneClickBet && !isDefaultRegisteredUser;
  const acceptedBetSum = `${betSumIn} ${currencySymbol}`;
  const possibleBetSum = `${c.formatCurrency(maxBet)} ${currencySymbol}`;
  const betSum = `${bet} ${currencySymbol}`;
  const isCoefDown = useMemo(
    () => Boolean(bets.filter((b) => b.isCoefDown).length),
    [bets]
  );
  const matchIdArray = bets.map((item) => item.event_id).join();
  const outcomeIds = bets.map((item) => item.outcome_id);
  const mappedVariants = selectedVarians
    .map((item) => `${item}/${variants.slice(-1)}`)
    .join();
  const withBonus = bets.find((item) => item.isBonus);

  useEffect(() => {
    // after success bet
    if (!isProcessing && isDone) {
      logAction(LOG_ACTIONS.BET_PLACED, {
        matchId: matchIdArray,
        betType: `${BET_TYPES_KEYS[type]} || ${
          freeRiskUsed ? 'Freebet' : 'Not freebet'
        }`,
        outcomeIds,
        oneClickBet: isOneClickBet,
        outcome:
          Number(coef.toFixed(2)) ||
          `${
            countVariants ? `${countVariants}/${countItems}` : mappedVariants
          }`,
        sum_bet: `${bet} ${currency}`,
        ...(withBonus && { withExpressBonus: true }),
        ...(oneClick && { oneClickBet: true }),
        ...(currentBetslip && { betslipTab: currentBetslip })
      });
    }
  }, [isProcessing, outcomeIds, isDone, isOneClickBet, type]);

  useEffect(() => {
    OPEN_BETSLIP_TAB(true);

    return () => {
      OPEN_BETSLIP_TAB(false);
    };
  }, []);

  const buttons = useMemo(() => {
    if (deposit === null && !showPreorder && !IS_WIDGET) {
      return null;
    }
    if (!isProcessing && isDone) {
      return (
        <SuccessButtons
          setStoreSum={SET_STORE_AMOUNT}
          isNullifyStoreAmount={isNullifyStoreAmount}
          isShowRetainButton={isShowRetainButton}
          isShowClearTimeout={isShowClearTimeout}
          data-role="betslip-succsess-button"
        />
      );
    }

    if (isPreOrderDone && showPreorder) {
      return <PreOrderButtons />;
    }

    return (
      <Buttons
        data-role="betslip-button"
        inputRef={inputRef}
        isAlwaysVip={isAlwaysVip}
        betDoubleConfirmation={betDoubleConfirmation}
        isPreorderOnly={isPreorderOnly}
        showTaxesBlock={showTaxesBlock}
        matchIdArray={matchIdArray}
        mappedVariants={mappedVariants}
        currentBetslip={currentBetslip}
        withBonus={withBonus}
        isBlockedShortRegister={isBlockedShortRegister}
        isBlockedUnverified={isBlockedUnverified}
      />
    );
  }, [
    deposit,
    isProcessing,
    isDone,
    isPreOrderDone,
    showPreorder,
    isAlwaysVip,
    betDoubleConfirmation,
    isPreorderOnly,
    showTaxesBlock,
    matchIdArray,
    mappedVariants,
    currentBetslip,
    withBonus,
    isBlockedUnverified,
    SET_STORE_AMOUNT,
    isNullifyStoreAmount,
    isShowRetainButton,
    isShowClearTimeout
  ]);

  const isAutoAcceptBetter = typeChanges === TYPE_CHANGES.ACCEPT_BETTER_ODDS;
  const isAutoAcceptAll = typeChanges === TYPE_CHANGES.ACCEPT_ALL_ODDS;

  const overlay = (isProcessing ||
    isDone ||
    showPreorder ||
    isVipBettingPropose) && (
    <div
      className={`${styles.loaderOverlay} ${
        isProcessing && !vipTime ? styles.isProcessingOverlay : ''
      }`}
    />
  );

  if (
    isOneClickBetCondition &&
    isOneClickBet &&
    (!isDone || (isDone && bets.length === 0)) &&
    (isAutoAcceptAll ||
      (isAutoAcceptBetter && !isCoefDown) ||
      (!isAutoAccept && !isCoefChanged))
  ) {
    return (
      <OneClickBet
        isMbn={isMbn}
        shouldCalculateCoef={shouldCalculateCoef}
        isShowBetterOddsButton={isShowBetterOddsButton}
      />
    );
  }
  return (
    <>
      {isSettingsOpen && !isDesktop && (
        <Settings isShowBetterOddsButton={isShowBetterOddsButton} />
      )}
      <div
        className={`${styles.wrapper} ${fastBet ? styles.fastBetWrapper : ''}`}
      >
        {overlay}
        <BetsList
          isConvertOutcomeName={isConvertOutcomeName}
          isShowEventGroup={isShowEventGroup}
          isShowCategoryName={isShowCategoryName}
          isShowTournamentName={isShowTournamentName}
          isShowDeleteInactiveButton={isShowDeleteInactiveButton}
          setStoreSum={SET_STORE_AMOUNT}
        />
        <Stake
          inputRef={inputRef}
          isMbn={isMbn}
          setStoreSum={SET_STORE_AMOUNT}
          winAmountCalcType={winAmountCalcType}
          presetBetAmountType={presetBetAmountType}
          hasSystemTypes={hasSystemTypes}
          isNeedChangeBetType={isNeedChangeBetType}
          shouldCalculateCoef={shouldCalculateCoef}
          isNewPresetCoefs={isNewPresetCoefs}
          fastBetAmounts={fastBetAmounts}
          isShowPossibleBets={isShowPossibleBets}
          isLoggedIn={isLoggedIn}
          isShowMaxButton={isShowMaxButton}
          showTaxesBlock={showTaxesBlock}
        />
        {showPredefinedAmounts && (
          <PredefinedAmounts
            defaultPredefinedAmounts={defaultPredefinedAmounts}
            isEditableDefaultPredefinedAmounts={
              isEditableDefaultPredefinedAmounts
            }
          />
        )}
        {vipOffer && isShowVipBetConfig && !isVip && <VipBetLabel />}
        {isDesktop && !isVip && (
          <PrivateContent>
            <RiskFreeBet />
          </PrivateContent>
        )}
      </div>
      <div
        className={clsx([
          styles.buttonsContainerSticky,
          fastBet && styles.withFastBet,
          isShowVipBet && !isAlwaysVip && !isDone && styles.activeVipBet
        ])}
      >
        <Statuses
          bet={bet}
          errors={errors}
          isDone={isDone && !isProcessing}
          wrapperClassName={styles.statusClass}
          acceptedBetSum={acceptedBetSum}
          possibleBetSum={possibleBetSum}
          betSum={betSum}
          isLoggedIn={isLoggedIn}
          isBlockedUnverified={isBlockedUnverified}
          isBlockedShortRegister={isBlockedShortRegister}
        />
        {(!isShowVipBet || isAlwaysVip || isDone) && (
          <>
            {!(isOneClickBet && isOneClickBetCondition) ? (
              <div
                className={styles.buttonsContainer}
                data-role="betslip-success-button-container"
              >
                {!isDesktop && !(isProcessing || isDone) && <RiskFreeBet />}
                {preorder && isPreOrderEnable && <PreOrder />}
                {isAuthenticationRequired && !showPreorder ? (
                  <>
                    <PrivateContent
                      fallback={
                        <NewCustomer
                          showNewCustomerQuestion={false}
                          isPreorderOnly={isPreorderOnly}
                        />
                      }
                    >
                      <Box>{buttons}</Box>
                    </PrivateContent>
                  </>
                ) : (
                  buttons
                )}
              </div>
            ) : (
              <Box className={styles.buttonsContainer}>
                <OneClickButtons
                  isShowAcceptButton={Boolean(
                    (isAutoAcceptBetter && isCoefDown) ||
                      (!isAutoAccept && isCoefChanged)
                  )}
                />
              </Box>
            )}
          </>
        )}
      </div>
      {isDesktop && (!isShowVipBet || isAlwaysVip) && !isDone && (
        <AutoAccept
          isShowBetterOddsButton={isShowBetterOddsButton}
          isDesktop={isDesktop}
        />
      )}
      {isShowVipBet && !isAlwaysVip && !isDone && (
        <VipBet showTaxesBlock={showTaxesBlock} />
      )}
    </>
  );
};

export default ActiveStep;
