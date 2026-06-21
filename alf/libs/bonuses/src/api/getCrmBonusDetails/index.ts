import { camelizeKeys } from 'humps';
import { z } from 'zod';
import { postAsUriParameters, validateScheme } from '@namespace/helpers';
import {
  detailsRoutsMap,
  TAB_BONUSES,
  TAB_CASINO,
  TAB_RISKFREE
} from '../../constants';
import {
  CrmFreeSpinBonusSchema,
  CrmFundsBonusSchema,
  CrmRiskFreeBonusSchema
} from '../../schemas';

type BonusDataParams = {
  bonus_id: string;
  lang: string;
  time_zone: string;
};

const InnerResponseSchema = z
  .discriminatedUnion('typeCheckingBonusType', [
    CrmRiskFreeBonusSchema,
    CrmFundsBonusSchema,
    CrmFreeSpinBonusSchema
  ])
  .nullable();

const ResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string(),
  response: InnerResponseSchema
});

type ResponseType = z.infer<typeof ResponseSchema>;

const BONUS_TYPE = {
  [TAB_RISKFREE]: 'crm_risk_free',
  [TAB_CASINO]: 'crm_free_spins',
  [TAB_BONUSES]: 'crm_funds'
};

type BonusTypeKey = 'casino' | 'bonus' | 'riskfree';

type CrmBonusMap = {
  casino: z.infer<typeof CrmFreeSpinBonusSchema>;
  bonus: z.infer<typeof CrmFundsBonusSchema>;
  riskfree: z.infer<typeof CrmRiskFreeBonusSchema>;
};

export const getCrmBonusDetails = <T extends BonusTypeKey>(
  bonusData: BonusDataParams,
  bonusType: T
): Promise<CrmBonusMap[T]> | null => {
  const url = detailsRoutsMap[bonusType] || '';

  if (url) {
    return postAsUriParameters<ResponseType>(url, bonusData)
      .then((data) => camelizeKeys<ResponseType>(data))
      .then((data) => {
        // need to normalize bonuses and add a new field for correct scheme checking
        const { response: bonusDetails } = data;

        if (bonusDetails) {
          return {
            ...data,
            response: {
              ...bonusDetails,
              typeCheckingBonusType: BONUS_TYPE[bonusType]
            }
          };
        }

        return data;
      })
      .then((fullResponse) => {
        const { response: bonusDetails } = fullResponse;

        validateScheme(ResponseSchema, fullResponse, {
          name: 'crmBonusDetails'
        });

        return bonusDetails as CrmBonusMap[T];
      });
  }
  return null;
};
