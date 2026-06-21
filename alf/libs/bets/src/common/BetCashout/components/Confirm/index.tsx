import { AText, Box, Button, ButtonSize } from '@alf/uikit';
import { useGetCurrencySymbol } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { BetCashoutClassNames } from '../../../types';

import styles from '../../index.module.css';

type ConfirmProps = {
  onProcessCashout?: () => void;
  onCancel?: () => void;
  amount: number;
  cardCurrency?: string;
  isProcessing?: boolean;
  classNames?: BetCashoutClassNames;
  buttonSize?: ButtonSize;
  isBetSlip?: boolean;
  cashoutBiggerCardSumIn?: boolean;
};

export const Confirm = ({
  onProcessCashout,
  onCancel,
  amount,
  cardCurrency,
  isProcessing,
  classNames = {},
  buttonSize = 'l',
  isBetSlip = false,
  cashoutBiggerCardSumIn = false
}: ConfirmProps) => {
  const { t } = useI18n();
  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(cardCurrency);
  const { wrapperClassName, buttonClassName, confirmButtonClassName } =
    classNames;
  return (
    <Box
      align="center"
      direction={isBetSlip ? 'column-reverse' : 'row'}
      className={`${styles.cashout} ${wrapperClassName}`}
    >
      <Button
        data-role="bets-cashout-cancel"
        className={`${isBetSlip ? styles.buttonWidth : styles.confirmButton} ${
          styles.firstButton
        }`}
        onClick={onCancel}
        disabled={isProcessing}
        intent="secondary"
        actionType="color1"
        size={buttonSize}
      >
        {t('bets.cashout.cancel')}
      </Button>
      <Button
        data-role="bets-cashout-confirm"
        onClick={onProcessCashout}
        className={`${isBetSlip ? styles.buttonWidth : styles.confirmButton} ${
          !isBetSlip && styles.cashoutButton
        } ${buttonClassName} ${confirmButtonClassName}`}
        processing={isProcessing}
        intent="primary"
        actionType="color1"
        size={buttonSize}
      >
        <Box direction="column" align="center" justify="center">
          <AText component="span" breed="BU" style={{ whiteSpace: 'nowrap' }}>
            {t('bets.cashout.confirm', [
              `${amount.toFixed(2)} ${currencySymbol}`
            ])}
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
