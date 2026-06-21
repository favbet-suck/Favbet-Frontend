import { useEffect } from 'react';
import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { WIN_AMOUNT_CALC_TYPE } from '@namespace/bets/src/constants';
import { useDeviceStore } from '@namespace/device';
import { useDidUpdateEffect } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useGetCurrentBalance } from '@namespace/user';
import {
  useIsFreeToPlayUser,
  useUserInfoLoaded,
  useUserStore
} from '@namespace/user/src/store';
import {
  BET_SLIP_STATUS_MAP,
  PRESET_BET_AMOUNT_TYPE,
  TYPE_CHANGES,
  VIP_BETSLIP_CARD_CHANGED,
  VIP_BETSLIP_INFO_ERRORS
} from '../../constants';
import { useBetSlipCatchAfterShareBet } from '../../hooks/useBetSlipCatchAfterShareBet';
import { useClearBetslipErrorsTimeout } from '../../hooks/useClearBetslipErrorsTimeout';
import useClearBetslipTimeout from '../../hooks/useClearBetSlipTimeout';
import {
  betslipActions,
  useBasketFields,
  useBetsCount,
  useBetslipStore
} from '../../store';
import { betslipLsStoreActions, useBetslipLsStore } from '../../storeLs';
import ActiveStep from './components/ActiveStep';
import EmptyState from './components/EmptyState';
import { MultiBetslipSwitch } from './components/MultiBetslipSwitch';
import OneClickBetToggle from './components/OneClickBetToggle';

import styles from './index.module.css';

const { SET_BASKET_NUMBER, UPDATE_NON_EMPTY_BASKETS } = betslipLsStoreActions;
const { FETCH_STORE } = betslipActions;

const BetSlip = ({ config, classNames = {} }) => {
  const { t } = useI18n();
  const isFreeToPlayUser = useIsFreeToPlayUser();
  const { isDesktop } = useDeviceStore();
  const {
    bet,
    min_bet: minBet,
    max_bet: maxBet,
    type_changes: typeChanges = TYPE_CHANGES.ALL_WARNINGS
  } = useBasketFields(['bet', 'min_bet', 'max_bet', 'type_changes']);
  const {
    status,
    isDone,
    isProcessing,
    showPreorder,
    isOneClickBet,
    isCoefChanged,
    fastBet,
    basketErrors = []
  } = useBetslipStore([
    'status',
    'isDone',
    'isProcessing',
    'showPreorder',
    'isOneClickBet',
    'isCoefChanged',
    'fastBet',
    'basketErrors'
  ]);
  const betsCount = useBetsCount();
  const { userInfoLoaded, isLoggedIn } = useUserInfoLoaded();
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');
  const userBalance = useGetCurrentBalance();
  const isAutoAccept = typeChanges !== TYPE_CHANGES.ALL_WARNINGS;

  const {
    isShowCategoryName = true,
    isShowDeleteInactiveButton = false,
    isShowTournamentName = true,
    shouldCalculateCoef = false,
    isConvertOutcomeName = true,
    isShowEventGroup = false,
    winAmountCalcType = WIN_AMOUNT_CALC_TYPE.CLEAN,
    presetBetAmountType = PRESET_BET_AMOUNT_TYPE.REPLACE,
    hasSystemTypes = false,
    isNeedChangeBetType = true,
    isShowBetterOddsButton = true,
    isNullifyStoreAmount = true,
    shouldClearSuccessCoupon = false,
    showOneClickBet = false,
    isAuthenticationRequired = true,
    isNewPresetCoefs = false,
    fastBetAmounts = [],
    isShowPossibleBets = true,
    isShowRetainButton,
    isShowMaxButton = true,
    isShowClearTimeout = false,
    isMbn = false,
    multiBetslipCount = 1,
    showTaxesBlock = false,
    isAlwaysVip = false,
    betDoubleConfirmation = false,
    isPreorderOnly = false,
    showPredefinedAmounts = false,
    isBlockedUnverified = false,
    isBlockedShortRegister = true,
    defaultPredefinedAmounts = [],
    isEditableDefaultPredefinedAmounts = true
  } = config;

  const { container: betSlipContainer } = classNames;

  const currentBasketNumber = useBetslipLsStore('basketNumber');
  const nonEmptyBaskets = useBetslipLsStore('nonEmptyBaskets');

  useEffect(() => {
    if (
      currentBasketNumber !== 0 &&
      (!multiBetslipCount ||
        Number(currentBasketNumber) + 1 > Number(multiBetslipCount))
    ) {
      // switch to default betslip, if multiBetslipCount config was changed or disabled (e.g. on other page)
      SET_BASKET_NUMBER(0);
    }
  }, [multiBetslipCount, currentBasketNumber]);

  useDidUpdateEffect(() => {
    FETCH_STORE();
  }, [currentBasketNumber]);

  useEffect(() => {
    if (Number(multiBetslipCount) > 1) {
      UPDATE_NON_EMPTY_BASKETS(Boolean(betsCount));
    }
  }, [betsCount, multiBetslipCount]);

  useClearBetslipTimeout({
    shouldClearSuccessCoupon,
    isSuccess: !isProcessing && isDone
  });

  const isOneClickBetCondition =
    isFreeToPlayUser &&
    showOneClickBet &&
    isLoggedIn &&
    !isDefaultRegisteredUser &&
    (betsCount === 0 ||
      (betsCount > 0 &&
        (!bet ||
          (!isAutoAccept && isCoefChanged) ||
          (userBalance >= bet && minBet <= bet && maxBet >= bet)))) &&
    (betsCount === 0 || (betsCount > 0 && isOneClickBet));

  const errorKey = basketErrors?.errors?.[0]?.c;
  const isVipBettingPropose = VIP_BETSLIP_INFO_ERRORS.includes(errorKey);
  const errors = isAlwaysVip
    ? basketErrors?.errors?.filter((err) => err.c !== VIP_BETSLIP_CARD_CHANGED)
    : basketErrors?.errors;

  const authenticationRequired = isAuthenticationRequired && userInfoLoaded;

  useBetSlipCatchAfterShareBet();
  useClearBetslipErrorsTimeout();

  return (
    <Box
      data-role="c-betSlip"
      direction="column"
      className={clsx(
        styles.container,
        fastBet && styles.fastBetContainer,
        betSlipContainer
      )}
    >
      {Number(multiBetslipCount) > 1 && (
        <MultiBetslipSwitch
          betslipCount={multiBetslipCount}
          isProcessing={isProcessing}
          isDone={isDone}
          showPreorder={showPreorder}
          isVipBettingPropose={isVipBettingPropose}
          nonEmptyBetslips={nonEmptyBaskets}
        />
      )}
      {isOneClickBetCondition && (
        <OneClickBetToggle
          errors={errors}
          showOneClickBet={showOneClickBet && isDesktop}
          isFreeToPlayUser={isFreeToPlayUser}
        />
      )}
      {}
      {betsCount > 0 || (isOneClickBet && isFreeToPlayUser) ? (
        status === BET_SLIP_STATUS_MAP.ACTIVE && (
          <ActiveStep
            isMbn={isMbn}
            errors={errors}
            isOneClickBetCondition={isOneClickBetCondition}
            isShowClearTimeout={isShowClearTimeout}
            isShowDeleteInactiveButton={isShowDeleteInactiveButton}
            isAuthenticationRequired={isAuthenticationRequired}
            isShowCategoryName={isShowCategoryName}
            isShowTournamentName={isShowTournamentName}
            shouldCalculateCoef={shouldCalculateCoef}
            isConvertOutcomeName={isConvertOutcomeName}
            isShowEventGroup={isShowEventGroup}
            winAmountCalcType={winAmountCalcType}
            presetBetAmountType={presetBetAmountType}
            hasSystemTypes={hasSystemTypes}
            isNeedChangeBetType={isNeedChangeBetType}
            isNewPresetCoefs={isNewPresetCoefs}
            fastBetAmounts={fastBetAmounts}
            isShowBetterOddsButton={isShowBetterOddsButton}
            isNullifyStoreAmount={isNullifyStoreAmount}
            isAutoAccept={isAutoAccept}
            isShowPossibleBets={isShowPossibleBets}
            isLoggedIn={isLoggedIn}
            isShowRetainButton={isShowRetainButton}
            isShowMaxButton={isShowMaxButton}
            isVipBettingPropose={isVipBettingPropose}
            showTaxesBlock={showTaxesBlock}
            isAlwaysVip={isAlwaysVip}
            betDoubleConfirmation={betDoubleConfirmation}
            isPreorderOnly={isPreorderOnly}
            showPredefinedAmounts={showPredefinedAmounts}
            defaultPredefinedAmounts={defaultPredefinedAmounts}
            isBlockedUnverified={isBlockedUnverified}
            isBlockedShortRegister={isBlockedShortRegister}
            currentBetslip={
              multiBetslipCount && Number(multiBetslipCount) > 1
                ? currentBasketNumber + 1
                : undefined
            }
            isEditableDefaultPredefinedAmounts={
              isEditableDefaultPredefinedAmounts
            }
          />
        )
      ) : (
        <EmptyState
          isAuthenticationRequired={authenticationRequired}
          textEmptyMessage={t('betslip.message.emptyBetslip')}
          additionalMessage={t('betslip.message.emptyBetslipAdditionalInfo')}
          isPreorderOnly={isPreorderOnly}
        />
      )}
    </Box>
  );
};

export default BetSlip;
