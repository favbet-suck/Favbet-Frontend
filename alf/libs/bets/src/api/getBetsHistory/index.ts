import { camelizeKeys } from 'humps';
import { prepareParams } from './prepareParams';
import { GetBetsHistoryParams, GetBetsHistoryResponse } from './types';

export const getBetsHistory: (
  args: GetBetsHistoryParams,
  send: (arg: unknown) => Promise<{ data: unknown }>
) => Promise<GetBetsHistoryResponse> = async (args, socketSend) => {
  const params = prepareParams(args);

  const result = await socketSend({
    cmd: 'bets_history/cardshistory',
    data: {
      params,
      filters: {
        extra: true
      }
    }
  });

  return camelizeKeys(result.data);
};
