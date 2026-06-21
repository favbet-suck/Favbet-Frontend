import { z } from 'zod';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { postAsUriParameters, validateScheme } from '@namespace/helpers';
import { acceptRoutsMap } from '../../constants';

const AcceptBonusResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string(),
  response: z.string().optional().nullable()
});

const AcceptRMBonusResponseSchema = z.object({
  error: z.string(),
  error_code: z.string(),
  response: z.object({
    errorCode: z.number(),
    errorText: z.string(),
    response: z.string().optional().nullable()
  })
});

type ResponseType = z.infer<typeof AcceptBonusResponseSchema>;
type RMBonusResponseType = z.infer<typeof AcceptRMBonusResponseSchema>;

type BonusParamsType = {
  bonus_id: number;
  lang: string;
  platform?: string;
  time_zone?: string;
};

export const handleAcceptResponse = (
  bonusParams: BonusParamsType,
  endpoint: string,
  serverResponse: ResponseType
) => {
  const { errorCode } = serverResponse;
  const logParams = {
    bonusParams,
    serverResponse,
    endpoint
  };
  if (errorCode === 0) {
    return 'accountingMessages.bonuses_crm_success_1';
  }
  logAction(LOG_ACTIONS.FREESPIN_ACCEPT_ERROR, logParams);
  throw new Error(`accountingMessages.bonuses_crm_error_${errorCode}`);
};

// TODO: it will be removed when api /accounting/api/crm_accept_bonus will be /service/node-bonuses/crm/v1/gamegate/acceptbonus
export const handleAcceptRMBonusResponse = (
  bonusParams: BonusParamsType,
  endpoint: string,
  serverResponse: RMBonusResponseType
) => {
  const { response, error } = serverResponse;
  const logParams = {
    bonusParams,
    serverResponse,
    endpoint
  };
  if (response?.errorCode) {
    const { errorCode } = response;
    if (errorCode === 0) {
      return 'accountingMessages.bonuses_crm_success_1';
    }
    logAction(LOG_ACTIONS.FREESPIN_ACCEPT_ERROR, logParams);
    throw new Error(`accountingMessages.bonuses_crm_error_${errorCode}`);
  }
  if (error === 'no') {
    return 'accountingMessages.bonuses_crm_success_1';
  }
  logAction(LOG_ACTIONS.FREESPIN_ACCEPT_ERROR, logParams);
  throw new Error('accountingMessages.bonuses_crm_error_1');
};

export const accept = async (
  bonusData: BonusParamsType,
  bonusType: 'bonus' | 'casino' | 'riskfree'
) => {
  const url: string = acceptRoutsMap[bonusType] || '';
  const response = await postAsUriParameters<
    ResponseType | RMBonusResponseType
  >(url, bonusData);
  validateScheme(
    bonusType === 'bonus'
      ? AcceptRMBonusResponseSchema
      : AcceptBonusResponseSchema,
    response,
    {
      name: 'acceptCrmBonus'
    }
  );
  return bonusType === 'bonus'
    ? handleAcceptRMBonusResponse(
        bonusData,
        url,
        response as RMBonusResponseType
      )
    : handleAcceptResponse(bonusData, url, response as ResponseType);
};
