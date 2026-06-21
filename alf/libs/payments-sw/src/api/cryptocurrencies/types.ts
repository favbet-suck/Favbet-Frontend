export type Config = {
  prefix: string;
  version?: string;
};

export type QueryParams = {
  cryptoCurrency: string;
};

export type WithdrawalWallet = {
  cryptoAddress: string;
};

export type GetDepositCryptoAddressParams = {
  cryptoCurrency: string;
  fiatCurrency: string;
  userId: number;
  serviceId: number;
};

export type DepositCryptoAddress = {
  address: string;
  tag?: string;
};
