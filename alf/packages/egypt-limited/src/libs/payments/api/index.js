import { camelizeKeys } from 'humps';
import { get, post } from '@namespace/helpers';
import { apiRoutes } from './apiRoutes';

export const getPaymentsConfig = () =>
  get(apiRoutes.getPaymentsConfig()).then(({ data }) => {
    const originalSwiftCodes = {};

    if (data.withdraw_fiat) {
      data.withdraw_fiat.forEach((item, index) => {
        if (item.swiftCodes) {
          originalSwiftCodes[index] = item.swiftCodes;
        }
      });
    }

    const camelizedData = camelizeKeys(data);

    if (camelizedData.withdrawFiat) {
      camelizedData.withdrawFiat = camelizedData.withdrawFiat.map(
        (item, index) => {
          if (originalSwiftCodes[index]) {
            return {
              ...item,
              swiftCodes: originalSwiftCodes[index]
            };
          }
          return item;
        }
      );
    }

    return camelizedData;
  });

export const getRecentHistory = (body) =>
  post({
    url: apiRoutes.getRecentHistory(),
    body,
    mode: 'cors'
  }).then(camelizeKeys);
