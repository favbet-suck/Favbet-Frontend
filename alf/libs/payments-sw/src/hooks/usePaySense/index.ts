import { useCallback, useMemo, useState } from 'react';
import { LOG_ACTIONS, useLogAmplitude } from '@namespace/analytics';
import { useGetCurrencySymbol } from '@namespace/common';
import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { PAYMENT_TYPES } from '../../constants';
import {
  STORE_PROPS,
  useGetPaymentService,
  usePaymentsStore
} from '../../store';
import { DepositPaymentFormProps } from '../../types/depositPaymentForm';
import { useGetDefaultDepositAmount } from '../useGetDefaultDepositAmount';
import { usePaymentMessages } from '../usePaymentMessages';
import { usePaySenseModal } from './usePaySenseModal';

type usePaySenseProps = {
  onDeposit: DepositPaymentFormProps['onDeposit'];
};

type FormData = {
  amount: string;
};

export const usePaySense = ({ onDeposit }: usePaySenseProps) => {
  const [qrCodeImage, setQrCodeImage] = useState('');
  const [redirectUrl, setRedirectUrl] = useState('');

  const { recommendedDepositAmount, activeServiceId } = usePaymentsStore([
    STORE_PROPS.RECOMMENDED_DEPOSIT_AMOUNT,
    STORE_PROPS.ACTIVE_SERVICE_ID
  ]);

  const logAmplitude = useLogAmplitude();
  const { isModalOpen, showModal, hideModal } = usePaySenseModal();

  const paymentServiceData = useGetPaymentService(PAYMENT_TYPES.DEPOSIT);

  const {
    preset,
    currency,
    limits,
    lastDepositAmount = '',
    hasBonus = false,
    isNodePayments
  } = paymentServiceData;

  const { min: minDeposit, max: maxDeposit } = limits ?? {};

  const getCurrencySymbol = useGetCurrencySymbol();
  const currencySymbol = getCurrencySymbol(currency);

  const { paymentServiceMessages } = usePaymentMessages({
    type: 'deposit',
    serviceId: activeServiceId
  });

  const paymentServiceMessage = paymentServiceMessages[0]?.depositMessage;

  const amountFromBonusSelection = getLocalStorageValue(
    LOCAL_STORAGE_KEYS.BONUS_SELECTION_AMOUNT,
    ''
  );

  const defaultDepositAmount = useGetDefaultDepositAmount(
    lastDepositAmount || amountFromBonusSelection
  );
  const defaultServiceValue = recommendedDepositAmount ?? defaultDepositAmount;

  const defaultValues = useMemo(
    () => ({
      amount: defaultServiceValue
    }),
    [defaultServiceValue]
  );

  const onSubmit = useCallback(
    async ({ amount }: FormData) => {
      logAmplitude({
        actionName: LOG_ACTIONS.DEPOSIT_SUBMIT,
        attributes: {
          deposit_amount: Number(amount),
          ...(activeServiceId && {
            service_id: activeServiceId
          })
        }
      });

      if (activeServiceId) {
        const payload = {
          amount,
          serviceId: activeServiceId,
          isNodePayments,
          version: 'v2'
        };

        const depositResult = await onDeposit(payload, undefined, false);

        if (depositResult) {
          const { data } = depositResult ?? {};
          const { formElements } = data;

          if (data?.redirectUrl && formElements) {
            setRedirectUrl(data.redirectUrl);
            setQrCodeImage(formElements.qrCodeImage);

            showModal();
          }
        }
      }
    },
    [activeServiceId, isNodePayments, logAmplitude, onDeposit, showModal]
  );

  return {
    currencySymbol,
    defaultValues,
    hasBonus,
    isModalOpen,
    maxDeposit,
    minDeposit,
    paymentServiceMessage,
    preset,
    qrCodeImage,
    redirectUrl,
    hideModal,
    onSubmit
  };
};
