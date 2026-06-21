import { useCallback } from 'react';
import { debounce } from 'lodash-es';
import { Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useBasketField, useBetslipStore } from '../../../../../../store';
import BetSumInput from './components/BetSumInput';
import SystemTypes from './components/SystemTypes';
import TaxesBlock from './components/TaxesBlock';

import styles from './index.module.css';

const Stake = ({
  setStoreSum,
  hasSystemTypes,
  isNeedChangeBetType,
  shouldCalculateCoef,
  inputError = '',
  isLoggedIn = false,
  isShowMaxButton,
  isMbn,
  showTaxesBlock = false,
  inputRef
}) => {
  const { isOneClickBet, isDone, bets } = useBetslipStore([
    'isOneClickBet',
    'isDone',
    'bets'
  ]);
  const bet = useBasketField('bet');

  const currentBetChange = useCallback(
    (newBet) => {
      const betAmount = Number(newBet);

      logAction(LOG_ACTIONS.PROTECTION_BET_INPUT_CHANGE, {
        message: 'Change bet amount on input',
        betAmount
      });
      logAction(LOG_ACTIONS.BET_AMOUNT_MANUAL_ENTER, {
        betAmount
      });

      setStoreSum(betAmount);
    },
    [setStoreSum]
  );
  const debouncedCurrentBetChange = debounce(currentBetChange, 500);

  if (isOneClickBet) {
    return (
      <>
        <Box align="end">
          <BetSumInput
            inputRef={inputRef}
            inputError={inputError}
            currentBet={bet}
            onChange={debouncedCurrentBetChange}
            shouldCalculateCoef={shouldCalculateCoef}
            isShowMinMax={isDone && bets.length > 0}
            isShowMaxButton={isShowMaxButton}
          />
        </Box>
      </>
    );
  }

  return (
    <div>
      <Box justify="between" wrap={true} className={styles.container}>
        {hasSystemTypes && (
          <SystemTypes
            isMbn={isMbn}
            isNeedChangeBetType={isNeedChangeBetType}
          />
        )}
        <BetSumInput
          inputRef={inputRef}
          currentBet={bet}
          onChange={debouncedCurrentBetChange}
          shouldCalculateCoef={shouldCalculateCoef}
          isLoggedIn={isLoggedIn}
          isShowMaxButton={isShowMaxButton}
        />
        {showTaxesBlock && <TaxesBlock />}
      </Box>
    </div>
  );
};

export default Stake;
