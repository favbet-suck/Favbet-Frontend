import { WalletType } from '../common/InHouseJackpotWinNotification/types';

interface IWinner {
  additionalCurrencies: Record<string, number>;
  amount: number;
  currency: string;
  gameId: string;
  reportedAt: {
    date: string;
    timezone: string;
    timezoneType: number;
  };
  serviceId: number;
  userId: string;
  convertedAmount?: number;
}

export type JackpotType = 'major' | 'mega' | 'mini' | 'minor';

interface IJackpot {
  activationAmount: number;
  activationAmountAdditionalCurrencies: Record<string, number>;
  additionalCurrencies: Record<string, number>;
  amount: number;
  amountCoef: number;
  currency: string;
  lastWinner: IWinner;
  maxWinner: IWinner;
  order: number;
  refreshRate: number;
  total: number;
}

export interface IJackpotNormalized extends IJackpot {
  convertedCurrency: string;
  convertedAmount: number;
  convertedActivationAmount: number;
}

export type JackpotsType = {
  [key in JackpotType]: IJackpot;
};

export type NormalizedJackpotsType = {
  [key in JackpotType]: IJackpotNormalized;
};

export interface TotalJackpotType {
  convertedAmount: number;
  maxValue: number;
  convertedCurrency: string;
  refreshRate?: number;
}

type JackpotWinStatus = 'accepted' | 'available' | 'expired';

export type JackpotWin = {
  id: number;
  userId: number;
  walletAmount: number;
  walletCurrency: string;
  userAmount: number;
  userCurrency: string;
  status: JackpotWinStatus;
  internalTransactionId: number;
  createdAt: string;
  updatedAt: string;
  providerGameId: string;
  providerId: number;
  providerTransactionId: string;
  cashdeskId: number;
  partnerId: number;
  internalGameId: string;
  jackpotType: JackpotType;
  walletType: WalletType;
  internalRoundId: number;
  expiresAt: string;
  userIp: string;
  error: string;
  sessionId: string;
  platform: number;
  operationId: number;
  manual: boolean;
  comment: string | null;
  requestId: string;
  bonusTemplateId: number;
  jackpotId?: number;
};

export type SingleJackpotConfigType = {
  providerId: string;
  showJackpotWidget?: boolean;
  showJackpotTickers?: boolean;
  jackpotAction?: string;
  jackpotImage?: string;
  jackpotCode?: string;
  displayType?: string;
};
