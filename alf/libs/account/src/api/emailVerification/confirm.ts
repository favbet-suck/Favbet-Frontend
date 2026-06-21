import { asyncAttempt, standartPost } from '@namespace/helpers';
import { apiRoutes } from '../apiRoutes';
import { ApiResponseSchema } from './types';

function safeParseApiResponse(input: unknown) {
  return ApiResponseSchema.safeParse(input);
}

const confirmEmailApi = (tokenId: string) =>
  standartPost(apiRoutes.confirmEmail, { token_id: tokenId });

export const confirmEmail = async (tokenId: string) => {
  const [err, res] = await asyncAttempt(confirmEmailApi, tokenId);
  const response = err || res;
  const result = safeParseApiResponse(response);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message
    }));

    console.error('ZOD validation failed.', errors);

    return null;
  }

  return result.data;
};
