import { Camelized } from 'humps';
import { DepositResponse, WithdrawResponse } from '../api/balance/types';

export type Option = { value: string; label: string };

export type PaymentType = 'deposit' | 'withdraw';

export type ResultDepositData =
  | Camelized<DepositResponse>
  | Camelized<WithdrawResponse>
  | null;

export type CityItem = { id: number; name: string };

export type DepositData = {
  userId: number | string;
  serviceId: number | string;
  amount: number;
  transactionId: string;
  prevCountOfSuccessfulDeposits: number;
  currency: string;
};

export type TransactionType = 'DEPOSIT' | 'WITHDRAWAL' | 'card_verify';
export type Status = 'completed' | 'canceled' | 'pending';

export type TransactionStatus = {
  transaction_id: number;
  type: TransactionType;
  status: Status;
  amount: string;
  currency: string;
};
