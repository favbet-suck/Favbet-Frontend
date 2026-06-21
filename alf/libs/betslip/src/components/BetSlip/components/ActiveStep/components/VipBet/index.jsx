import { useCallback, useEffect, useMemo } from 'react';
import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction, useLogAmplitude } from '@namespace/analytics';
import { Amount } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import {
  BET_TYPES_KEYS,
  VIP_BETSLIP_INFO_ERRORS
} from '../../../../../../constants';
import {
  betslipActions,
  useBasketFields,
  useBetslipStore,
  useBetslipSyncParams
} from '../../../../../../store';
import AcceptChange from '../AcceptChange';
import { VipBetLabel } from '../VipBetLabel';
import VipTimer from './components/VipTimer';

import styles from './index.module.css';

const { FETCH_STORE, PUSH_VIP_STAKE } = betslipActions;

const VipBet = ({ showTaxesBlock }) => {
  const logAmplitude = useLogAmplitude();
  const { t } = useI18n();
  const { vipTime, isProcessing, isOneClickBet, bets } = useBetslipStore([
    'vipTime',
    'isProcessing',
    'isOneClickBet',
    'bets'
  ]);
  const outcomeIds = useMemo(() => bets.map((item) => item.outcome_id), [bets]);
  const {
    time_stamp: timestamp,
    bet,
    error = [],
    bet_sum_out: possibleWin,
    currency,
    vip: isVip,
    type,
    max_bet: maxBet
  } = useBasketFields([
    'time_stamp',
    'bet',
    'error',
    'bet_sum_out',
    'currency',
    'vip',
    'type',
    'max_bet'
  ]);
  const syncParams = useBetslipSyncParams();

  const confirmVipBet = useCallback(async () => {
    await PUSH_VIP_STAKE(syncParams);
    FETCH_STORE();
    logAction(LOG_ACTIONS.BET_SLIP_SEND_VIP_BET);
    logAmplitude({
      actionName: LOG_ACTIONS.SPORTS_BOOK_BET_PLACE,
      attributes: {
        bet_type: BET_TYPES_KEYS[type],
        bet_amount: bet,
        one_click_bet: isOneClickBet,
        markets_count: bets.filter(({ isBonus }) => !isBonus).length,
        max_bet: maxBet === bet,
        vip_bet: isVip
      }
    });
  }, [
    syncParams,
    bet,
    outcomeIds,
    logAmplitude,
    type,
    isOneClickBet,
    bets.length,
    maxBet,
    isVip
  ]);

  useEffect(() => {
    FETCH_STORE();
  }, []);

  if (vipTime && isProcessing) {
    return <VipTimer vipTime={vipTime} timestamp={timestamp} />;
  }

  if (error.length) {
    const errorKey = error[0].c;

    if (VIP_BETSLIP_INFO_ERRORS.includes(errorKey)) {
      return (
        <div className={styles.acceptChange}>
          <AcceptChange isDisplaySum={true} showTaxesBlock={showTaxesBlock} />
        </div>
      );
    }
  }

  return (
    <div className={styles.general}>
      <VipBetLabel className={styles.vipBetLabel} />
      <Box className={styles.controls}>
        <Button
          size="l"
          fullWidth={true}
          className={styles.confirmButton}
          onClick={confirmVipBet}
          data-role="vip-place-bet-button"
        >
          <Box direction="column" align="center">
            <AText size="m" breed="BU">
              {`${t('betslip.button.placeBet')} ${bet} ${currency}`}
            </AText>
            {Boolean(bet) && (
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
                  amount={`${possibleWin} ${currency}`}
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
      </Box>
    </div>
  );
};

export default VipBet;
