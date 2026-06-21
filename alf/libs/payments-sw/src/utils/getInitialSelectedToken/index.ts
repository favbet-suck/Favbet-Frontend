import { Token } from '../../api/tokens/types';

export const getInitialSelectedToken = (userTokens?: Token[]) =>
  userTokens?.[0]?.paymentToken ?? '';
