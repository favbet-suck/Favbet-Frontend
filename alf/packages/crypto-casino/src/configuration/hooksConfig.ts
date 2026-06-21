import { HOOK_NAMES, ThemeConfig } from '@namespace/themes';
import { useDepositSuccessHandler } from '../hooks/useDepositSuccessHandler';

export const hooksConfig: ThemeConfig['hooksConfig'] = {
  [HOOK_NAMES.USE_DEPOSIT_SUCCESS_HANDLER]: useDepositSuccessHandler
};
