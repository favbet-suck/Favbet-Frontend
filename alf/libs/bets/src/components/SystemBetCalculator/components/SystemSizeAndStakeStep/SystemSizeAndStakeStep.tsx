import type React from 'react';
import { useCallback, useRef, useState } from 'react';
import { range } from 'lodash-es';
import {
  AlertNotification,
  AText,
  Box,
  Button,
  Input,
  Select
} from '@alf/uikit';
import { SelectOnChangeDataType } from '@alf/uikit/src/components/Select/types';
import { useDeviceStore } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { ErrorLabel } from '../../common/ErrorLabel/ErrorLabel';
import { StepLabel } from '../../common/StepLabel/StepLabel';
import {
  AMOUNT_MAX_SUM,
  AMOUNT_MIN_SUM,
  SYSTEM_MAX_SIZE,
  SYSTEM_MIN_SIZE
} from '../../constants';
import { SystemSizeAndStake } from '../../types';
import { roundingNumberToCharacter } from '../../utils/roundingNumberToCharacter';

import styles from './index.module.css';

type SystemSizeAndStakeStepProps = {
  onDelete?: () => void;
  onConfirm?: (payload: SystemSizeAndStake) => void;
};

export const SystemSizeAndStakeStep = ({
  onDelete = () => {},
  onConfirm = () => {}
}: SystemSizeAndStakeStepProps) => {
  const { isDesktop } = useDeviceStore();
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [systemX, setSystemX] = useState(SYSTEM_MIN_SIZE);
  const [systemY, setSystemY] = useState(SYSTEM_MIN_SIZE + 1);
  const [amount, setAmount] = useState<string>('');
  const [isAmountValid, setIsAmountValid] = useState(false);
  const [isErrorMessage, setIsErrorMessage] = useState(false);
  const isSystemValid = systemY >= systemX;
  const maxOptionsX = systemY === SYSTEM_MAX_SIZE ? systemY : systemY + 1;

  const optionsX = range(SYSTEM_MIN_SIZE, maxOptionsX).map((value) => ({
    value,
    title: String(value)
  }));

  const optionsY = range(SYSTEM_MIN_SIZE + 1, SYSTEM_MAX_SIZE + 1).map(
    (value) => ({
      value,
      title: String(value)
    })
  );

  const handleChangeSystemX = useCallback(
    (newSystemX: SelectOnChangeDataType) => {
      setSystemX(Number(newSystemX.value ?? SYSTEM_MIN_SIZE));
      onDelete();
    },
    [onDelete]
  );

  const handleChangeSystemY = useCallback(
    (newSystemY: SelectOnChangeDataType) => {
      setSystemY(Number(newSystemY.value ?? SYSTEM_MIN_SIZE + 1));

      if (Number(systemX) >= Number(newSystemY.value)) {
        setSystemX(Number(newSystemY.value) - 1);
      }

      onDelete();
    },
    [onDelete, systemX]
  );

  const handleChangeAmount = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const numberValue = roundingNumberToCharacter(e.target.value);
      const number = Number(numberValue);

      if (number < AMOUNT_MIN_SUM || number > AMOUNT_MAX_SUM) {
        setIsErrorMessage(true);
        setIsAmountValid(false);
      } else {
        setIsErrorMessage(false);
        setIsAmountValid(true);
      }

      setAmount(numberValue);
      onDelete();
    },
    [onDelete]
  );

  const handleClear = useCallback(() => {
    setSystemX(SYSTEM_MIN_SIZE);
    setSystemY(SYSTEM_MIN_SIZE + 1);
    setAmount('');
    setIsAmountValid(false);
    onDelete();
  }, []);

  const handleConfirm = useCallback(() => {
    if (isAmountValid && onConfirm) {
      onConfirm({ systemX, systemY, amount });
    }
  }, [isAmountValid, onConfirm, systemX, systemY, amount]);

  return (
    <Box direction="column">
      <StepLabel labelText="1" text="step1.label" />
      <Box margin="0 0 ms 0">
        <Box>
          <Box align="center" margin="0 s 0 0">
            <AText
              data-role="system-bet-calc-label-system"
              size="m"
              breed="R"
              color="txt_color_3"
            >
              {t('system-bet-calculator.select.label1')}
            </AText>
          </Box>
          <Select
            data-role="system-bet-calc-system"
            options={optionsX}
            onChange={handleChangeSystemX}
            value={systemX}
            size="s"
            isDesktop={isDesktop}
            className={styles.select}
          />
        </Box>
        <Box>
          <Box align="center" margin="0 m">
            <AText
              data-role="system-bet-calc-label-outOf"
              size="m"
              breed="R"
              color="txt_color_3"
            >
              {t('system-bet-calculator.select.label2')}
            </AText>
          </Box>
          <Select
            data-role="system-bet-calc-outOf"
            options={optionsY}
            onChange={handleChangeSystemY}
            size="s"
            value={systemY}
            isDesktop={isDesktop}
            className={styles.select}
          />
        </Box>
        <Box margin="0 m 0 0">
          <Box align="center" margin="0 s 0 m">
            <AText
              data-role="system-bet-calc-label-amount"
              size="m"
              breed="R"
              color="txt_color_3"
            >
              {t('system-bet-calculator.select.label3')}
            </AText>
          </Box>
          <Input
            data-role="system-bet-calc-amount"
            wrapperClassName={styles.input}
            placeholder={t('system-bet-calculator.amount.placeholder')}
            onChange={handleChangeAmount}
            type="number"
            inputRef={inputRef}
            value={amount}
            size="s"
          />
        </Box>
        <Box>
          <Button
            data-role="system-bet-calc-btn-confirm"
            size="l"
            intent="primary"
            actionType="color1"
            className={styles.btn}
            onClick={handleConfirm}
            disabled={!(isSystemValid && isAmountValid)}
          >
            {t('system-bet-calculator.btn.confirm')}
          </Button>
          <Button
            data-role="system-bet-calc-btn-clear"
            size="l"
            intent="secondary"
            actionType="color1"
            className={styles.btn}
            onClick={handleClear}
          >
            {t('system-bet-calculator.btn.clear')}
          </Button>
        </Box>
      </Box>
      {isErrorMessage && <ErrorLabel labelText="amount.error" />}
      <AlertNotification
        data-role="system-bet-calc-firs-step-alert"
        message={t('system-bet-calculator.alert.text1')}
        classNames={{ messageClassName: styles.alert }}
        isWithIcon={false}
      />
    </Box>
  );
};
