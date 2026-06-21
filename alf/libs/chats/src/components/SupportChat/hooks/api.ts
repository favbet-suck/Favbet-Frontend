import { camelizeKeys } from 'humps';
import { get } from '@namespace/helpers';

type SignaturePayload = {
  userId?: string | number;
  email?: string;
  nonce?: string;
  signature?: string;
  createdAt?: string | number;
};

type SignatureResponse = {
  data?: SignaturePayload;
};

export const getSignature = async (): Promise<SignaturePayload> =>
  get<SignatureResponse>('/service/cs/v1/web-chat/user-data').then((res) => {
    const { data } = camelizeKeys(res) as SignatureResponse;
    return data ?? {};
  });
