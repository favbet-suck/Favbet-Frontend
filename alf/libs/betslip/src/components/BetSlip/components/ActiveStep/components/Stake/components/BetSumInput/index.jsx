import { useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, Input } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { PrivateContent } from '@namespace/auth';
import {
  Amount,
  useGetCurrencySymbol,
  useGetNumberOfDecimalPlaces
} from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { IS_WIDGET } from '@namespace/widget';
import {
  BET_TYPES_KEYS,
  VIP_BETSLIP_INFO_ERRORS
} from '../../../../../../../../constants';
import {
  useBasketFields,
  useBetslipStore
} from '../../../../../../../../store';
import { replaceNumbersForDecimal } from '../../../../../../../../utils/replaceNumbersForDecimal';
import TotalOdds from './components/TotalOdds';
import { useIframeInputControl } from './hooks/useIframeInputControl';

import styles from './index.module.css';

const BetSumInput = ({
  currentBet,
  onChange,
  shouldCalculateCoef,
  inputError = '',
  isShowMinMax = true,
  isLoggedIn = false,
  isShowMaxButton = true,
  inputRef
}) => {
  const logAmplitude = useLogAmplitude();
  const { t, c } = useI18n();
  const { isDesktop } = useDeviceStore();
  const { isDone, isOneClickBet, isProcessing } = useBetslipStore([
    'isDone',
    'isOneClickBet',
    'isProcessing'
  ]);
  const {
    bet_sum_in: betSumIn,
    bet_sum_out: betSumOut,
    min_bet: minBet,
    max_bet: maxBet,
    currency = '',
    error,
    type
  } = useBasketFields([
    'bet_sum_in',
    'bet_sum_out',
    'min_bet',
    'max_bet',
    'currency',
    'error',
    'type'
  ]);
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);
  const [value, setValue] = useState(currentBet || '');
  const numberOfDecimalPlaces = useGetNumberOfDecimalPlaces();
  useIframeInputControl({ inputRef, value });

  const handleInputChange = useCallback(
    ({ target }) => {
      if (target.validity?.valid) {
        const valueFormatted = replaceNumbersForDecimal(
          target.value,
          numberOfDecimalPlaces
        );
        if (valueFormatted !== undefined && valueFormatted[0] !== '.') {
          setValue(valueFormatted);
          onChange(valueFormatted);
        }
      }
    },
    [onChange, numberOfDecimalPlaces]
  );

  const setMaxBet = useCallback(() => {
    const valueFormatted = (
      Math.floor(maxBet * 10 ** numberOfDecimalPlaces) /
      10 ** numberOfDecimalPlaces
    ).toFixed(numberOfDecimalPlaces);
    setValue(valueFormatted);
    onChange(valueFormatted);
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_MAX_BET_CLICK,
      attributes: {
        bet_type: BET_TYPES_KEYS[type],
        bet_amount: maxBet
      }
    });
    logAction(LOG_ACTIONS.MAX_BET_CLICK, {
      betAmount: maxBet
    });
  }, [maxBet, numberOfDecimalPlaces, onChange, logAmplitude, type]);

  const handleInputClean = useCallback(() => {
    setValue('');
    onChange('');
  }, []);

  useEffect(() => {
    if (VIP_BETSLIP_INFO_ERRORS.includes(error[0]?.c)) {
      setValue(
        replaceNumbersForDecimal(maxBet.toString(), numberOfDecimalPlaces)
      );
    }
  }, [error, numberOfDecimalPlaces]);

  useEffect(() => {
    if (
      ((isDesktop && inputRef && inputRef.current && !isDone) ||
        (inputError && inputRef)) &&
      !IS_WIDGET
    ) {
      inputRef.current.focus();
    }
  }, [isDesktop, inputRef, betSumIn, betSumOut, isDone, inputError]);

  useEffect(() => {
    if (Number(currentBet) !== Number(value)) {
      setValue(currentBet || '');
    }
  }, [currentBet]);

  const onFocus = useCallback((e) => {
    setTimeout(() => {
      e.target.selectionStart = e.target.value.length;
    }, 0);
  }, []);

  return (
    <Box className={styles.general}>
      <Box align="center" className={styles.totalOddsContainer}>
        <TotalOdds
          shouldCalculateCoef={shouldCalculateCoef}
          isOneClickBet={isOneClickBet}
        />
      </Box>
      <Box direction="column">
        <Box justify="end" align="center" gap="xs">
          {!isOneClickBet && isLoggedIn && isShowMaxButton && (
            <Button
              intent="secondary"
              size="l"
              onClick={setMaxBet}
              className={styles.maxBetButton}
              data-role="betslip-max-bet-button"
            >
              {t('betslip.stake.maxBetButton.title')}
            </Button>
          )}
          <Box>
            <Input
              intent={inputError !== '' ? 'error' : 'default'}
              size="s"
              type="text"
              inputMode="decimal"
              placeholder={t('betslip.stake.input.placeholder')}
              value={value}
              clearable={IS_WIDGET ? isDesktop : true}
              onChange={handleInputChange}
              onClean={handleInputClean}
              className={clsx(
                styles.input,
                value ? styles.withValue : styles.withoutValue,
                currencySymbol.length === 1 && styles.withCurrencySymbol
              )}
              wrapperClassName={`${styles.inputWrapper} ${styles.betSumInput}`}
              inputRef={inputRef}
              align="right"
              currency={currencySymbol}
              disabled={isProcessing}
              onFocus={onFocus}
              data-role={`betslip-bet-${value ? 'sum' : 'empty'}-input`}
            />
            {value && (
              <Box align="center" className={styles.currency}>
                <AText size="m" color="input_txt_placeholder">
                  {currencySymbol}
                </AText>
              </Box>
            )}
          </Box>
        </Box>
        {value > 0 && (
          <Amount
            amount={`${value} ${currency}`}
            noFormattedAmount={value}
            displayOnlyConvertedAmount={true}
            className={styles.convertedAmount}
            convertedAmountColor="betslip_txt_color_5"
            convertedAmountBreed="B"
            convertedCurrencyBreed="B"
          />
        )}
        {inputError !== '' ? (
          <AText
            data-role="bet-sum-input-error"
            size="s"
            color="state_error"
            className={styles.inputError}
          >
            {t(inputError)}
          </AText>
        ) : (
          isShowMinMax && (
            <PrivateContent>
              <Box
                align="center"
                justify="end"
                padding="0 0 0 xs"
                className={styles.info}
              >
                <AText
                  size="s"
                  color="input_help_txt"
                  data-role="betslip-min-bet-text"
                >
                  {`${t('betslip.stake.minBet')} `}
                  <Amount
                    amount={`${c.formatCurrency(minBet)} ${currency}`}
                    noFormattedAmount={minBet}
                    currentAmountColor="input_help_txt"
                    convertedAmountColor="input_help_txt"
                    currentAmountBreed="B"
                    currentCurrencyBreed="B"
                    convertedCurrencyBreed="B"
                    convertedAmountBreed="B"
                    data-role="betslip-min-bet"
                  />
                </AText>
              </Box>
            </PrivateContent>
          )
        )}
      </Box>
    </Box>
  );
};

export default BetSumInput;
