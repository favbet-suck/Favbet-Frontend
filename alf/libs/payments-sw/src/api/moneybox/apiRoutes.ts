const FIN_ENGINE_PATH = '/service/fin_engine';
const MONEYBOX_PATH = '/v1/saving_wallet';

export const apiRoutes = {
  getBalance: (): string => `${FIN_ENGINE_PATH}${MONEYBOX_PATH}/balance`,
  topUpBalance: (): string => `${FIN_ENGINE_PATH}${MONEYBOX_PATH}/save`,
  withdraw: (): string => `${FIN_ENGINE_PATH}${MONEYBOX_PATH}/restore`
};
