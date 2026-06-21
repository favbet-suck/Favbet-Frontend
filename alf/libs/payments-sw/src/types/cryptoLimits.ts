type Quote = {
  providerId: string;
  fiatAmount: string;
  isInLimits: boolean;
  cryptoAmount: string;
  minFiatAmount: string;
  maxFiatAmount: string;
  minCryptoAmount: string;
  maxCryptoAmount: string;
};

export interface CryptoLimits {
  min?: number;
  max?: number;
  isFiat?: boolean;
  rates?: Quote[];
}
