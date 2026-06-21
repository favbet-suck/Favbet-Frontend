import { useCallback, useEffect, useState } from 'react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { socketSend } from '@namespace/socket';

type CashoutResponse = {
  data: {
    cashout_sum: number;
  };
};

type UseCashoutReturn = {
  amount: number | null;
  isConfirm: boolean;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  onProcessCashout: () => Promise<boolean>;
  isProcessing: boolean;
};

const isErrorCode = (e: unknown, code: number): boolean =>
  typeof e === 'object' && e !== null && 'code' in e && e.code === code;

export const useCashout = (
  cardId: string | number,
  isBetDetails = false,
  defaultAmount = 0
): UseCashoutReturn => {
  const { t } = useI18n();
  const { errorNotification, successNotification } = useNotifications();
  const [amount, setAmount] = useState<number | null>(0);
  const [isConfirm, setConfirm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCashoutError = useCallback(
    (e: unknown) => {
      if (isErrorCode(e, -24)) {
        errorNotification(t('bets.cashout.error'));
        return true;
      }
      return false;
    },
    [errorNotification, t]
  );

  const getCashoutAmount = useCallback(async () => {
    const response: CashoutResponse = await socketSend({
      cmd: 'bets/check_cashout',
      data: { card_id: cardId }
    });
    const { cashout_sum: sum } = response?.data;

    setAmount(sum || null);

    return sum;
  }, [cardId]);

  const checkAvailability = useCallback(async () => {
    try {
      const cashoutAmount = await getCashoutAmount();
      return [true, cashoutAmount];
    } catch (e) {
      handleCashoutError(e);
    }

    return [false];
  }, [getCashoutAmount, t]);

  const processCashout = useCallback(async () => {
    setIsProcessing(true);

    try {
      await socketSend({
        cmd: 'bets/cashout',
        data: { card_id: cardId }
      });

      successNotification(t('bets.cashout.success'));
      setAmount(null);
      return true;
    } catch (e) {
      handleCashoutError(e);
      setIsProcessing(false);
    }

    return false;
  }, [cardId, t]);

  const onConfirm = async () => {
    const oldAmount = amount;
    const [isAvailable, newAmount] = await checkAvailability();

    if (oldAmount !== newAmount && isAvailable) {
      errorNotification(t('bets.cashout.errorAmountChanged'));
    } else if (!isAvailable) {
      setAmount(null);
    } else {
      setConfirm(true);
    }
  };

  const onCancel = () => setConfirm(false);

  const onProcessCashout = useCallback(async () => {
    try {
      const oldAmount = amount;
      const newAmount = await getCashoutAmount();

      if (oldAmount !== newAmount) {
        errorNotification(t('bets.cashout.errorAmountChanged'));
        return false;
      }

      return processCashout();
    } catch (e) {
      handleCashoutError(e);
      setAmount(null);
    }

    return false;
  }, [processCashout, getCashoutAmount, amount, t]);

  useEffect(() => {
    if (cardId && isBetDetails) {
      getCashoutAmount();
    }
  }, [getCashoutAmount, cardId]);

  useEffect(() => {
    setAmount(defaultAmount);
  }, [defaultAmount]);

  return {
    amount,
    isConfirm,
    onConfirm,
    onCancel,
    onProcessCashout,
    isProcessing
  };
};
