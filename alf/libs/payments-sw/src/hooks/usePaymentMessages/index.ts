import { useMemo } from 'react';
import { useSiteSettings } from '@namespace/cms';
import {
  BankMessage,
  PaymentServiceMessage,
  PaymentShemeMessage
} from '../../types/cautionMessages';
import { filterMessages } from './filterMessages';

interface UsePaymentMessagesParams {
  type: 'deposit' | 'withdrawal';
  serviceId: number | null;
  scheme?: string;
  bank?: string | null;
}

export const usePaymentMessages = ({
  type,
  serviceId,
  scheme,
  bank
}: UsePaymentMessagesParams) => {
  const {
    paymentServiceMessages,
    paymentSchemeMessages,
    bankMessages
  }: {
    paymentServiceMessages?: PaymentServiceMessage[];
    paymentSchemeMessages?: PaymentShemeMessage[];
    bankMessages?: BankMessage[];
  } = useSiteSettings();

  return useMemo(
    () => ({
      paymentServiceMessages: filterMessages({
        messages: paymentServiceMessages,
        type,
        key: 'serviceId',
        value: serviceId
      }),
      paymentSchemeMessages: filterMessages({
        messages: paymentSchemeMessages,
        type,
        key: 'scheme',
        value: scheme
      }),
      bankMessages: filterMessages({
        messages: bankMessages,
        type,
        key: 'bank',
        value: bank
      })
    }),
    [
      bank,
      bankMessages,
      paymentSchemeMessages,
      paymentServiceMessages,
      scheme,
      serviceId,
      type
    ]
  );
};
