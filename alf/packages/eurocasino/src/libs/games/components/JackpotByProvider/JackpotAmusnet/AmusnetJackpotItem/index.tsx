import { memo, useEffect, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { formatAmount, useSetJackpot } from '@namespace/games';
import { useI18n } from '@namespace/i18n';
import { DEFAULT_PROVIDER_JP_REFETCH_DELAY_S } from '../../../../constants';
import { OdometerWrapper } from '../../common/OdometerWrapper';
import {
  JACKPOT_IDENTIFIERS,
  JACKPOT_LEVEL_IMAGE_INFO,
  PROVIDER_JP_TICK_DELAY_MS
} from '../../constants';

import styles from './index.module.css';

type AmusnetJackpotItemProps = {
  jackpotAmount?: number;
  currency: string;
  jackpotIdentifier: (typeof JACKPOT_IDENTIFIERS)[keyof typeof JACKPOT_IDENTIFIERS];
  levelIndex: number;
  isCentsHidden?: boolean;
};

type JackpotTickValues = {
  initialValue: number;
  nextValue: number;
};

export const AmusnetJackpotItem = memo(
  ({
    jackpotAmount,
    currency,
    jackpotIdentifier,
    levelIndex,
    isCentsHidden
  }: AmusnetJackpotItemProps) => {
    const { c } = useI18n();

    const {
      casinoProviderJpRefetchDelayS = DEFAULT_PROVIDER_JP_REFETCH_DELAY_S
    } = useOtherSettings();
    const refetchDelayMs = casinoProviderJpRefetchDelayS * 1000;

    const [values, setValues] = useState<JackpotTickValues>({
      initialValue: 0,
      nextValue: 0
    });

    useEffect(() => {
      const currentWinAmount = Number(jackpotAmount);

      setValues((prevValues) => {
        // no initial state(first interval) or jackpot amount changed down(someone won) - tick this round from 99% to 100% of jackpot
        if (
          !prevValues.initialValue ||
          currentWinAmount < prevValues.nextValue
        ) {
          return {
            initialValue: currentWinAmount * 0.99,
            nextValue: currentWinAmount
          };
        }

        // regular update from prev value to next value
        return {
          initialValue: prevValues.nextValue,
          nextValue: currentWinAmount
        };
      });
    }, [jackpotAmount]);

    const { initialValue, nextValue } = values;

    const textRef = useSetJackpot({
      initialValue,
      formatTotal: formatAmount,
      step:
        (nextValue - initialValue) /
        (refetchDelayMs / PROVIDER_JP_TICK_DELAY_MS),
      delay: PROVIDER_JP_TICK_DELAY_MS,
      isSkipImmediateSetOnUpdate: true,
      isAddSpacesToJackpotAmount: false
    });
    const isSpadesJp = levelIndex === 0;

    const { levelsImages } = JACKPOT_LEVEL_IMAGE_INFO[jackpotIdentifier];
    const JackpotLevelImage = levelsImages[levelIndex];

    return (
      <Box align="center">
        {!isSpadesJp && JackpotLevelImage && (
          <Box right="s" className={styles.jackpotLevelImageWrapper}>
            <JackpotLevelImage />
          </Box>
        )}
        <Box
          align="baseline"
          className={clsx([
            styles.amountCurrencyWrapper,
            isSpadesJp && styles.amountCurrencyWrapperSpades
          ])}
        >
          <AText
            className={clsx([styles.amount, isSpadesJp && styles.amountSpades])}
          >
            {initialValue && (
              <OdometerWrapper
                initialValue={initialValue}
                textRef={textRef}
                isCentsHidden={isCentsHidden}
              />
            )}
          </AText>
          <AText
            className={clsx([
              styles.currency,
              isSpadesJp && styles.currencySpades
            ])}
          >
            {c.formatCurrencySymbol(currency)}
          </AText>
        </Box>
      </Box>
    );
  }
);
