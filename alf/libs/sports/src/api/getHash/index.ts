import { postRPC } from '@namespace/helpers';
import type { RpcResponse } from '@namespace/helpers/src/utils/fetch/types';
import type { ServiceId } from '../../store/types';

type Response = RpcResponse<{
  hash: [{ operator_hash: string }];
}>;

export const getHash = (serviceId: ServiceId = 0) =>
  postRPC<Response>('frontend/partner_config/get', {
    by: {
      service_id: {
        $in: [serviceId]
      }
    },
    fields: ['hash']
  });
