import type React from 'react';
import { useCallback, useRef } from 'react';
import { AText, Box, Checkbox, Input } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { MIN_WINNING_COEF } from '../../constants';
import { EventOdd as EventOddType, EventOddsChange } from '../../types';
import { roundingNumberToCharacter } from '../../utils/roundingNumberToCharacter';

import styles from './index.module.css';

type EventOddProps = Omit<EventOddType, 'key'> & {
  onChange: (change: EventOddsChange) => void;
};

export const EventOdd = ({ index, coef, winning, onChange }: EventOddProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { t } = useI18n();

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newCoef = roundingNumberToCharacter(e.target.value);

      onChange({ index, coef: newCoef });
    },
    [index, onChange]
  );

  const handleCheck = useCallback(
    (newWinning: boolean) => {
      onChange({ index, coef, winning: newWinning });
    },
    [coef, index, onChange]
  );

  return (
    <Box align="center" margin="0 0 xs 0">
      <AText
        data-role={`system-bet-calc-row-${index}`}
        className={styles.cell}
        breed="R"
        size="m"
        color="input_label_txt"
      >
        {index + 1}
      </AText>
      <Input
        data-role={`system-bet-calc-odd-${index}`}
        wrapperClassName={styles.input}
        placeholder={t('system-bet-calculator.amount.placeholder')}
        type="number"
        inputRef={inputRef}
        min={MIN_WINNING_COEF}
        value={String(coef)}
        onChange={handleChange}
      />
      <Checkbox
        data-role={`system-bet-calc-checkbox-${index}`}
        size="m"
        checked={winning}
        onChange={handleCheck}
      />
    </Box>
  );
};
