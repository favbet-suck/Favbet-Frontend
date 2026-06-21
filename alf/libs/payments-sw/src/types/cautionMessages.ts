export interface Message {
  country: string;
  deposit: boolean;
  depositMessage?: string;
  endTime: number | null;
  startTime: number | null;
  withdrawal: boolean;
  withdrawalMessage?: string;
}

export interface BankMessage extends Message {
  bank: string;
}

export interface PaymentServiceMessage extends Message {
  serviceId: string;
}

export interface PaymentShemeMessage extends Message {
  scheme: string;
}
