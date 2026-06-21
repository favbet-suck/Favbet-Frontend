import { Camelized, camelizeKeys } from 'humps';
import { isEmpty } from 'lodash-es';
import { z } from 'zod';
import { post, validateScheme } from '@namespace/helpers';
import {
  BsBonusSchema,
  CrmFreeSpinBonusSchema,
  CrmFundsBonusSchema,
  CrmRiskFreeBonusSchema
} from '../../schemas';
import { BonusTypesKeys } from '../../types';

const BonusSchema = z.object({
  type: z.enum([
    'crm_funds',
    'crm_risk_free',
    'crm_free_spins',
    'bs_pwb',
    'bs_pws'
  ]),
  currency: z.string(),
  data: z.discriminatedUnion('typeCheckingBonusType', [
    CrmRiskFreeBonusSchema,
    CrmFundsBonusSchema,
    CrmFreeSpinBonusSchema,
    BsBonusSchema
  ])
});

const InnerDataSchema = z.object({
  bonuses: z.array(BonusSchema),
  pagination: z.object({
    limit: z.number(),
    offset: z.number(),
    page: z.number(),
    nextPageExist: z.boolean()
  })
});

const ResponseSchema = z.object({
  data: InnerDataSchema,
  status: z.string(),
  errorCode: z.string().optional(),
  message: z.string().optional()
});

type ResponseType = z.infer<typeof ResponseSchema>;
type InnerDataType = z.infer<typeof InnerDataSchema>;

type BonusTypeKeys = 'crm_funds' | 'crm_risk_free' | 'crm_free_spins' | 'bs';

const isBsType = (type: string): type is 'bs_pwb' | 'bs_pws' => {
  return type.startsWith('bs');
};

export const getBffBonusesHistory = async ({
  pagination,
  bonusSourceType,
  filterData
}: {
  pagination: { limit: number | string; page: number };
  bonusSourceType: BonusTypesKeys[];
  filterData?: { bonusTypes: string[]; bonusStatuses: string[] };
}): Promise<Camelized<InnerDataType>> => {
  const { bonusTypes, bonusStatuses } = filterData || {};

  return post<ResponseType>('/service/bff/v1/bonuses/history/get', {
    pagination,
    ...(filterData && {
      filter: {
        bonus_type: bonusTypes,
        bonus_state: bonusStatuses
      }
    }),
    ...(!isEmpty(bonusSourceType) && { bonus_source_type: bonusSourceType })
  })
    .then((response): ResponseType => {
      const { data } = response;
      const { bonuses } = data;

      return {
        ...response,
        data: {
          ...data,
          bonuses: bonuses.map(({ type, currency, data: bonusData }) => {
            const currentBonusType: BonusTypeKeys = isBsType(type)
              ? 'bs'
              : type;

            return {
              type,
              currency,
              data: {
                ...bonusData,
                typeCheckingBonusType: currentBonusType
              }
            };
          })
        } as InnerDataType
      };
    })
    .then((response) => {
      const camelizedResponse = camelizeKeys<ResponseType>(response);
      validateScheme(ResponseSchema, camelizedResponse, {
        name: 'getAllTypesBonusesHistory'
      });

      const { errorCode, data, status } = camelizedResponse;
      if (status === 'success') {
        return data;
      }

      return Promise.reject(errorCode);
    })
    .catch((e) => {
      return Promise.reject(e);
    });
};
