import { camelizeKeys } from 'humps';
import { del, validateScheme } from '@namespace/helpers';
import { cancelWithdrawalSchema } from './schemas';
import { cancelWithdrawalRespose } from './types';

export const cancelWithdrawal = (id: number) =>
  del<cancelWithdrawalRespose>({
    url: `/service/payments/v2/withdrawal/${id}`
  }).then((data) => {
    validateScheme(cancelWithdrawalSchema, data, {
      name: 'cancelWithdrawal'
    });
    return camelizeKeys<cancelWithdrawalRespose>(data);
  });
