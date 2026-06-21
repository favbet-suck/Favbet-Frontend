import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { BET_TYPES_KEYS } from '@namespace/betslip';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BET_TYPES } from '../../constants';
import { useCashout } from '../../hooks/useCashout';
import { betsActions } from '../../store';
import { BetCashoutProps } from '../types';
import { Confirm } from './components/Confirm';

import styles from './index.module.css';

const { FETCH_BET_DETAILS, UPDATE_BETS_ITEM } = betsActions;

export const BetCashout = ({
  betCard,
  classNames = {},
  isBetDetails = false,
  isBetSlip = false,
  buttonSize = 'l',
  amplitudeEntryPoint = ''
}: BetCashoutProps) => {
  const logAmplitude = useLogAmplitude();
  const { sportBetsHistory, cyberSport, betDetails } = useGeneralRoutes();
  const { t, c } = useI18n();
  const {
    cardId,
    cardCurrency,
    cashout = {},
    extra = {},
    cardcontainerCcType: betType,
    elements = []
  } = betCard;
  const [eventData] = elements;
  const { eventName, eventId, sportId, sportName } = eventData || {};
  const cardSumIn = extra?.cardSumIn || betCard?.cardSumIn;
  const cashoutSum =
    cashout && 'cashoutSum' in cashout ? Number(cashout.cashoutSum) : undefined;
  const { wrapperClassName, buttonClassName } = classNames;
  const {
    amount,
    isConfirm,
    onConfirm,
    onCancel,
    onProcessCashout,
    isProcessing
  } = useCashout(cardId, isBetDetails, cashoutSum);
  const { cashoutConfig = {} } = useOtherSettings();
  const { cashoutTax } = cashoutConfig;

  const cashoutAmountWithTax =
    cashoutTax && amount ? Number((amount * cashoutTax).toFixed(2)) : null;
  const cashoutBiggerCardSumIn =
    cashoutAmountWithTax && cashoutAmountWithTax >= Number(cardSumIn);

  const cashoutAmount = !cashoutTax ? amount : cashoutAmountWithTax;

  const onAmplitudeTrack = (props: { isConfirmation?: boolean } = {}) => {
    const { isConfirmation = false } = props;
    const betTypeKey = betType
      ? BET_TYPES_KEYS[betType as keyof typeof BET_TYPES_KEYS]
      : undefined;
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_CASHOUT_CLICK,
      attributes: {
        entry_point: amplitudeEntryPoint,
        ...(betTypeKey && { bet_type: betTypeKey }),
        ...(betType === BET_TYPES.SINGLE && {
          event_id: eventId,
          event_name: eventName,
          sport_id: sportId,
          sport_name: sportName
        }),
        ...(isConfirmation && { confirmation: isConfirmation })
      },
      isMatchPath: true,
      additionalRoutes: {
        profile: isBetDetails ? betDetails : sportBetsHistory,
        cybersport: cyberSport
      }
    });
  };

  const onProcess = useCallback(async () => {
    const result = await onProcessCashout();
    onAmplitudeTrack({ isConfirmation: true });
    if (result && isBetDetails) {
      FETCH_BET_DETAILS(cardId);
    } else {
      UPDATE_BETS_ITEM(cardId);
    }
  }, [onProcessCashout, onAmplitudeTrack, isBetDetails, cardId]);

  const handleConfirm = useCallback(() => {
    onConfirm();
    onAmplitudeTrack();
  }, [onConfirm, onAmplitudeTrack]);

  if (!amount || !cashoutAmount) {
    return null;
  }

  if (isConfirm) {
    return (
      <Confirm
        amount={cashoutAmount}
        cashoutBiggerCardSumIn={cashoutBiggerCardSumIn || false}
        isBetSlip={isBetSlip}
        buttonSize={buttonSize}
        cardCurrency={cardCurrency}
        onCancel={onCancel}
        onProcessCashout={onProcess}
        isProcessing={isProcessing}
        classNames={classNames}
      />
    );
  }

  return (
    <Box align="center" className={clsx(styles.cashout, wrapperClassName)}>
      <Button
        intent="primary"
        actionType="color1"
        size={buttonSize}
        onClick={handleConfirm}
        className={`${styles.confirmButton} ${buttonClassName}`}
        data-role="bets-cashout-button"
      >
        <Box direction="column" align="center" justify="center">
          <AText component="span" breed="BU">
            {t('bets.cashout.cashout')}

            <Amount
              className={styles.amount}
              amount={`${c.formatCurrency(cashoutAmount)} ${cardCurrency}`}
              noFormattedAmount={cashoutAmount}
              convertedAmountColor="btn_primary_txt_color_1"
              currentAmountColor="btn_primary_txt_color_1"
              convertedAmountSize="m"
              currentAmountSize="m"
              currentAmountBreed="B"
              currentCurrencyBreed="B"
              convertedAmountBreed="B"
              convertedCurrencyBreed="B"
              data-role="bets-cashout-button"
            />
          </AText>
          {cashoutBiggerCardSumIn && (
            <AText size="xs" component="span" breed="BU">
              {t('bets.cashout.profitTaxable')}
            </AText>
          )}
        </Box>
      </Button>
    </Box>
  );
};
