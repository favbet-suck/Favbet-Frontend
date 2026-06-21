import { useEffect } from 'react';
import { EmailConfirmationStandalone } from '@namespace/account';
import { OPTIMOVE_EVENTS, useLogOptimove } from '@namespace/analytics';

export const EmailConfirmation = ({ isSuccessPage }) => {
  const logOptimove = useLogOptimove();

  useEffect(() => {
    if (isSuccessPage) {
      const currentISODate = new Date().toISOString();

      logOptimove(OPTIMOVE_EVENTS.EMAIL_CONFIRMATION_SUCCESS, {
        date_and_time: currentISODate
      });
    }
  }, [isSuccessPage]);

  return (
    <EmailConfirmationStandalone
      isSuccessPage={isSuccessPage}
      buttonConfig={{
        size: 'm',
        fullWidth: true,
        intent: 'primary',
        actionType: 'color1'
      }}
    />
  );
};
