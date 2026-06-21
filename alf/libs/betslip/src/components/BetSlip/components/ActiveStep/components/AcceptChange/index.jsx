import { useCallback } from 'react';
import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import {
  callGtmEvent,
  GTM_EVENT,
  LOG_ACTIONS,
  logAction
} from '@namespace/analytics';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BET_TYPES_KEYS } from '../../../../../../constants';
import {
  betslipActions,
  useBasketFields,
  useBetslipStore,
  useBetslipSyncParams
} from '../../../../../../store';

import styles from './index.module.css';

const { PUSH_VIP_MAX, SET_STORE_AMOUNT, CLEAN_STORE } = betslipActions;

const AcceptChange = ({
  showAccept,
  handleAccept,
  isDisplaySum = false,
  showTaxesBlock
}) => {
  const { t, c } = useI18n();
  const syncParams = useBetslipSyncParams();

  const {
    bet,
    max_bet: maxBet,
    coef,
    currency,
    type: basketType,
    bet_sum_out: betSumOut
  } = useBasketFields([
    'bet',
    'max_bet',
    'coef',
    'currency',
    'type',
    'bet_sum_out'
  ]);
  const { isProcessing, isDone, isSettingsOpen } = useBetslipStore([
    'isProcessing',
    'isDone',
    'isSettingsOpen'
  ]);

  const onCancel = useCallback(async () => {
    await SET_STORE_AMOUNT(0);
    await CLEAN_STORE();
  }, []);

  const placeMaxBetHandler = useCallback(() => {
    if (!isProcessing && !isDone) {
      PUSH_VIP_MAX(syncParams);

      callGtmEvent(GTM_EVENT.PLACE_BET, {
        event_category: 'Betslip',
        event_label: BET_TYPES_KEYS[basketType] || basketType
      });
      logAction(LOG_ACTIONS.BET_ATTEMPT, {
        bet,
        coef,
        type: basketType,
        currency
      });
    }
  }, [isProcessing, isDone, syncParams, coef, bet, basketType, currency]);

  return (
    <Box className={clsx([styles.controls, isDisplaySum && styles.column])}>
      <Box
        className={clsx([
          styles.buttonContainer,
          !isDisplaySum && styles.firstButtonContainer
        ])}
      >
        {showAccept ? (
          <Button
            size="l"
            fullWidth={true}
            onClick={handleAccept}
            disabled={isSettingsOpen}
          >
            {t('betslip.button.acceptBet')}
          </Button>
        ) : (
          <Button
            size="l"
            fullWidth={true}
            onClick={placeMaxBetHandler}
            disabled={isSettingsOpen}
          >
            <Box direction={isDisplaySum ? 'column' : 'row'} align="center">
              <AText size="m" breed="BU">
                {`${t('betslip.button.placeBet')} ${
                  isDisplaySum ? `${c.formatCurrency(maxBet)} ${currency}` : ''
                }`}
              </AText>
              {Boolean(bet) && isDisplaySum && (
                <Box align="center">
                  <AText
                    size="m"
                    transform="capitalize"
                    className={styles.placeBetTitlePossible}
                  >
                    {t(
                      showTaxesBlock
                        ? 'betslip.taxInfo.taxedWin'
                        : 'betslip.possibleWin'
                    )}
                  </AText>
                  <Amount
                    amount={`${betSumOut} ${currency}`}
                    currentAmountSize="m"
                    convertedAmountSize="m"
                    currentAmountColor="btn_primary_txt_color_1"
                    convertedAmountColor="btn_primary_txt_color_1"
                    currentAmountBreed="B"
                    currentCurrencyBreed="B"
                  />
                </Box>
              )}
            </Box>
          </Button>
        )}
      </Box>
      <Box
        className={clsx([
          styles.buttonContainer,
          !isDisplaySum && styles.secondButtonContainer
        ])}
        padding={isDisplaySum ? 'xs 0 0 0' : ''}
      >
        <Button
          intent="secondary"
          size="l"
          fullWidth={true}
          onClick={onCancel}
          disabled={isSettingsOpen}
          data-role="vip-bet-cancel-button"
        >
          {t('betslip.button.cancel')}
        </Button>
      </Box>
    </Box>
  );
};

export default AcceptChange;
