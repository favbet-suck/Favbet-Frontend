import { useCallback } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';

export const useFailedToLoadErrorNotification = () => {
  const { errorNotification } = useNotifications();
  const { plexErrorRequestFeedbackConfig } = useOtherSettings();

  const { t } = useI18n();
  return useCallback(() => {
    if (plexErrorRequestFeedbackConfig?.isErrorFeedbackTurnedOn) {
      errorNotification(
        t(
          plexErrorRequestFeedbackConfig?.plexErrorRequestTranslationKey ||
            '500page.errorText'
        )
      );
    }
  }, [errorNotification, t, plexErrorRequestFeedbackConfig]);
};
