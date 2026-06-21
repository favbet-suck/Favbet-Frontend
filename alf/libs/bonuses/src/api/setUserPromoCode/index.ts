import { z } from 'zod';
import { postAsUriParameters, validateScheme } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';

const ResponseSchema = z.object({
  errorCode: z.number(),
  errorText: z.string(),
  response: z.string().nullable().optional()
});

type ResponseType = z.infer<typeof ResponseSchema>;

export const setUserPromoCode = (data: { promocode: string }) =>
  postAsUriParameters<ResponseType>(
    apiRoutes.setUserPromoCode,
    data,
    true
  ).then((fullResponse) => {
    const { errorCode } = fullResponse;

    validateScheme(ResponseSchema, fullResponse, { name: 'setPromoCode' });

    return errorCode;
  });
