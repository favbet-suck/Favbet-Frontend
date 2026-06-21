import { useCallback, useEffect, useMemo, useState } from 'react';
import { range } from 'lodash-es';
import { AText, Box, InfoMessage } from '@alf/uikit';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { CalculationsStep } from './components/CalculationsStep/CalculationsStep';
import { EventOddsStep } from './components/EventOddsStep/EventOddsStep';
import { GoToMain } from './components/GoToMain/GoToMain';
import { SystemSizeAndStakeStep } from './components/SystemSizeAndStakeStep/SystemSizeAndStakeStep';
import { MAX_WINNING_COEF, MIN_WINNING_COEF } from './constants';
import { EventOdd, EventOddsChange, SystemSizeAndStake } from './types';

import styles from './index.module.css';

export const SystemBetCalculator = () => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();
  const [isCalculationStep, setIsCalculationStep] = useState(false);
  const [isDisableCalcButton, setIsDisableCalcButton] = useState(true);
  const [isShowOddsError, setIsShowOddsError] = useState(false);
  const [sizeAndStake, setSizeAndStake] = useState<SystemSizeAndStake | null>(
    null
  );
  const systemX = sizeAndStake?.systemX;
  const systemY = sizeAndStake?.systemY;
  const amount = sizeAndStake?.amount ?? 0;
  const [eventOdds, setEventOdds] = useState<EventOdd[]>([]);
  const isSizeAndStake = useMemo(() => Boolean(sizeAndStake), [sizeAndStake]);

  const handleDeleteSizeAndStake = () => {
    setIsCalculationStep(false);
    setSizeAndStake(null);
    setEventOdds([]);
  };

  const handleOddsChange = useCallback(
    ({ index, ...updates }: EventOddsChange) => {
      setIsCalculationStep(false);
      const isValid =
        Number(updates.coef) >= MIN_WINNING_COEF &&
        Number(updates.coef) <= MAX_WINNING_COEF;
      setIsShowOddsError(!isValid);

      setEventOdds((odds) =>
        odds.map((odd) =>
          odd.index === index
            ? {
                ...odd,
                ...updates,
                valid: isValid
              }
            : odd
        )
      );
    },
    []
  );

  const handleShowCalculationStep = () => {
    return setIsCalculationStep(true);
  };

  const handleDeleteEventOdds = () => {
    setIsCalculationStep(false);
    setEventOdds(
      range(0, Number(systemY)).map((index) => ({
        index,
        key: index,
        coef: '',
        winning: true
      }))
    );
  };

  useEffect(() => {
    if (systemY) {
      setEventOdds(
        range(0, Number(systemY)).map((index) => ({
          index,
          key: index,
          coef: '',
          winning: true
        }))
      );
    }
  }, [systemY]);

  useMemo(() => {
    const isAllCoefFilled = eventOdds.every((el) => Number(el.coef) > 0);
    const isAllCoefValid = eventOdds.every(
      (el) => Boolean(el.valid) && Number(el.coef) > 0
    );
    setIsDisableCalcButton(!isAllCoefValid);

    return isAllCoefFilled && setIsShowOddsError(!isAllCoefValid);
  }, [eventOdds]);

  if (!isDesktop) {
    return <GoToMain />;
  }

  return (
    <Box margin="l ms" direction="column">
      <SystemSizeAndStakeStep
        onConfirm={setSizeAndStake}
        onDelete={handleDeleteSizeAndStake}
      />
      {isSizeAndStake && (
        <Box>
          <EventOddsStep
            eventOdds={eventOdds}
            onChange={handleOddsChange}
            onCalculate={handleShowCalculationStep}
            onDelete={handleDeleteEventOdds}
            isDisableCalcButton={isDisableCalcButton}
            isShowOddsError={isShowOddsError}
          />
          {isCalculationStep && systemX && systemY && (
            <CalculationsStep
              eventOdds={eventOdds}
              systemX={Number(systemX)}
              systemY={Number(systemY)}
              amount={amount}
            />
          )}
        </Box>
      )}
      <InfoMessage
        data-role="system-bet-calc-info-message-1"
        icon="info"
        className={styles.info}
      >
        <AText breed="R" size="s" color="state_info">
          {t('system-bet-calculator.info.text1')}
        </AText>
      </InfoMessage>
    </Box>
  );
};
