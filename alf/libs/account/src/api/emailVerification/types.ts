import { z } from 'zod';
import { EMAIL_CONFIRM_ERRORS } from './constants';

export const SuccessSchema = z.object({
  status: z.literal('success'),
  data: z.object({}).strict()
});

const BaseErrorSchema = z.object({
  status: z.literal('error'),
  message: z.string(),
  errorCode: z.enum([
    EMAIL_CONFIRM_ERRORS.EMAIL_IN_USE,
    EMAIL_CONFIRM_ERRORS.TOKEN_NOT_FOUND,
    EMAIL_CONFIRM_ERRORS.DOMAIN_BLOCKED
  ])
});

const VerifyLockedErrorSchema = BaseErrorSchema.extend({
  errorCode: z.literal(EMAIL_CONFIRM_ERRORS.VERIFY_LOCKED),
  data: z.object({ expiry: z.number() })
});

const ErrorSchema = z.discriminatedUnion('errorCode', [
  VerifyLockedErrorSchema,
  BaseErrorSchema
]);

export const ApiResponseSchema = z.union([SuccessSchema, ErrorSchema]);

export type ApiResponse = z.infer<typeof ApiResponseSchema>;
