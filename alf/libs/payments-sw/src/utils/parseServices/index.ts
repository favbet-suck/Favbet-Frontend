import { isUndefined } from 'lodash-es';
import { flatten } from 'ramda';
import { PaymentMethod } from '../../api/config/types';
import { PaymentRedirectMap } from '../../api/getPaymentRedirectMap';
import { PAYMENT_SERVICE_IDS } from '../../constants';
import { PaymentType } from '../../types/common';
import {
  ActiveNetwork,
  CMSPaymentServicesDescription,
  PaymentService
} from '../../types/paymentService';
import { formatLastDepositAmount } from '..';

interface FilteredSystem {
  limits?: {
    max?: number;
    min?: number;
  };
  networks?: ActiveNetwork[];
  lastDepositAmount?: string;
}

export const parseServices = (
  type: 'deposit' | 'withdraw',
  paymentSystems: PaymentMethod[],
  paymentServicesDescription: CMSPaymentServicesDescription,
  currency: string,
  paymentRedirectMap: PaymentRedirectMap = {}
) => {
  const availableServiceIds = flatten(Object.values(PAYMENT_SERVICE_IDS));
  const availableServiceDescriptionList = Object.keys(
    paymentServicesDescription
  );
  const filteredSystems = paymentSystems
    ?.filter(
      ({ serviceId }) =>
        availableServiceIds.includes(serviceId) &&
        availableServiceDescriptionList.includes(String(serviceId))
    )
    .map((system) => {
      // TODO: Temporary workaround - Replace serviceId based on CMS configuration
      // This workaround will be removed in https://jira.betinvest.work/browse/FPS-2935
      const redirectConfig = paymentRedirectMap[system.serviceId];
      const withdrawServiceId = redirectConfig?.withdraw;
      const depositConfig = redirectConfig?.deposit || {};

      if (type === 'withdraw' && !isUndefined(withdrawServiceId)) {
        return {
          ...system,
          serviceId: withdrawServiceId,
          token: {
            canCreateNew: true,
            required: true,
            schema: [
              {
                isKeyField: true,
                name: 'cardNumber',
                required: true,
                type: 'string'
              }
            ],
            type: 'custom'
          }
        };
      }
      if (type === 'deposit') {
        return {
          ...system,
          ...depositConfig
        };
      }
      return system;
    });

  return {
    ids: filteredSystems?.map(({ serviceId }) => serviceId),
    data: filteredSystems?.reduce(
      (acc, system) => {
        const {
          limits: { max: maxLimit = 0, min: minLimit = 0 } = {},
          networks = [],
          lastDepositAmount
        } = system as FilteredSystem;
        const limits = {
          max: Number(maxLimit),
          min: Number(minLimit)
        };
        const defaultNetwork = networks.find(({ isDefault }) => isDefault);
        const { [type]: configByType = {}, ...rest } =
          paymentServicesDescription[system.serviceId] || {};
        acc[system.serviceId] = {
          ...rest,
          ...configByType,
          ...system,
          limits,
          serviceId: system.serviceId,
          currency,
          activeNetwork: defaultNetwork
        };

        if (lastDepositAmount) {
          acc[system.serviceId] = {
            ...acc[system.serviceId],
            lastDepositAmount: formatLastDepositAmount(lastDepositAmount)
          };
        }

        return acc;
      },
      {} as Record<number, PaymentService<PaymentType>>
    )
  };
};
