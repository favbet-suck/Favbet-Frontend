import { useEffect } from 'react';
import {
  AUTH_METHOD_STEP_TYPES,
  AUTH_METHOD_TYPES
} from '../../../../constants/auth';
import { useAuthMethod } from '../../../../hooks';
import { AuthMethodTabs } from '../../../AuthMethodTabs';
import { Step1 as RecoveryByPhone } from '../RecoveryByPhone/Step1';
import { SendCodeToEmail } from '../SendCodeToEmail';

const multiComponentsMap = {
  [AUTH_METHOD_TYPES.EMAIL]: SendCodeToEmail,
  [AUTH_METHOD_TYPES.PHONE]: RecoveryByPhone
};

export const SendChangePasswordMultiWays = ({ onTabChange, ...props }) => {
  const { tabIndex, handleTabIndexChange } = useAuthMethod();

  useEffect(() => {
    if (onTabChange) {
      const stepperId = AUTH_METHOD_STEP_TYPES[tabIndex];

      if (stepperId) {
        onTabChange(stepperId);
      }
    }
  }, [onTabChange, tabIndex]);

  return (
    <AuthMethodTabs
      tabIndex={tabIndex}
      handleTabIndexChange={handleTabIndexChange}
      multiComponentsMap={multiComponentsMap}
      {...props}
    />
  );
};
