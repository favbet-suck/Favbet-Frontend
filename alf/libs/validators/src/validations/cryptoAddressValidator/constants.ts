export const currenciesByNetworkMap = {
  BITCOIN: 'BTC',
  ERC20: 'ETH',
  BEP20: 'ETH', // binance smart chain network uses ethereum validator in lib code
  TRC20: 'TRON',
  SOLANA: 'SOL',
  XRP: 'XRP',
  LITECOIN: 'LTC',
  DOGECOIN: 'DOGE',
  BITCOINCASH: 'BCH',
  CARDANO: 'ADA',
  TON: 'TON'
} as const;
