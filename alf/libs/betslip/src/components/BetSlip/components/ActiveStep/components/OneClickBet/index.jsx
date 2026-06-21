import { useCallback, useEffect, useState } from 'react';
import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { BET_TYPES_KEYS } from '../../../../../../constants';
import {
  betslipActions,
  useBasketFields,
  useBetslipStore,
  useBetslipSyncParams
} from '../../../../../../store';
import AutoAccept from '../AutoAccept';
import Stake from '../Stake';

import styles from './index.module.css';

const { SET_STORE_AMOUNT, ONE_CLICK_BET_PUSH_STAKE, CLEAN_STORE } =
  betslipActions;

const OneClickBet = ({
  shouldCalculateCoef,
  isShowBetterOddsButton,
  isMbn
}) => {
  const logAmplitude = useLogAmplitude();
  const syncParams = useBetslipSyncParams();
  const { t } = useI18n();
  const { bets, isProcessing, isOneClickBet } = useBetslipStore([
    'bets',
    'isProcessing',
    'isOneClickBet'
  ]);
  const {
    bet,
    type,
    vip: isVip,
    max_bet: maxBet
  } = useBasketFields(['bet', 'type', 'vip', 'max_bet']);
  const [inputError, setInputError] = useState('');
  const [oldBetsLen, setOldBetsLen] = useState(0);

  const pushStake = useCallback(() => {
    ONE_CLICK_BET_PUSH_STAKE(syncParams);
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
    setOldBetsLen(bets.length);
  }, [
    syncParams,
    bet,
    bets.length,
    isOneClickBet,
    isVip,
    logAmplitude,
    maxBet,
    type
  ]);

  useEffect(() => {
    if (!bet && bets.length > 0) {
      setInputError('betslip.oneClickBet.stake.error');
    } else if (inputError) {
      CLEAN_STORE();
      setInputError('');
    } else if (bet && oldBetsLen < bets.length) {
      pushStake();
    }
  }, [bet, bets]);

  return (
    <div className={styles.wrapper} data-role="one-click-bet-wrapper">
      {isProcessing && (
        <Box
          align="center"
          direction="column"
          justify="center"
          className={styles.loaderWrapper}
          data-role="one-click-processing"
        >
          <Icon
            name="icons/general/state/loader"
            color="accent_color_1"
            className={styles.loader}
            data-role="one-click-bet-processing"
          />
          <AText
            data-role="one-click-bet-processing-title"
            breed="BU"
            color="betslip_txt_color_1"
            size="l"
          >
            {t('betslip.oneClickBet.processing.title')}
          </AText>
          <AText
            data-role="one-click-bet-processing-second-title"
            breed="BU"
            color="betslip_txt_color_1"
            size="l"
          >
            {t('betslip.oneClickBet.processing.subtitle')}
          </AText>
        </Box>
      )}
      <div>
        <AText
          size="l"
          breed="BU"
          color="betslip_txt_color_1"
          align="center"
          className={styles.title}
          data-role="one-click-bet-title"
        >
          {t('betslip.oneClickBet.title1')}
        </AText>
        <AText
          size="l"
          breed="BU"
          color="betslip_txt_color_1"
          align="center"
          className={styles.title}
          data-role="one-click-bet-second-title"
        >
          {t('betslip.oneClickBet.title2')}
        </AText>
        <AText
          size="l"
          color="betslip_txt_color_1"
          align="center"
          className={styles.stakeTitle}
          data-role="one-click-bet-stake-title"
        >
          {t('betslip.oneClickBet.stake.title')}
        </AText>
        <div className={styles.betStakeWrapper}>
          <Stake
            isMbn={isMbn}
            setStoreSum={SET_STORE_AMOUNT}
            shouldCalculateCoef={shouldCalculateCoef}
            inputError={inputError}
            data-role="one-click-bet"
          />
        </div>
        <AutoAccept
          isShowBetterOddsButton={isShowBetterOddsButton}
          isShowForOneClickBet={true}
          isDesktop={true}
        />
      </div>
    </div>
  );
};

export default OneClickBet;
