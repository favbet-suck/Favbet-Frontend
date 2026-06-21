import { uniq } from 'lodash-es';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';

const useDelayedErrorNotifications = () => {
  const { errorNotification } = useNotifications();
  const { t } = useI18n();

  return async (errors) => {
    const uniqErrors = uniq(errors.map(({ message }) => message));
    const delay = uniqErrors.length > 1 ? 4000 : 5000;
    const callErrorNotification = async (message, index) => {
      await new Promise((resolve) =>
        setTimeout(resolve, index === 0 ? 0 : delay)
      );
      errorNotification(t(message), delay - 50);
    };

    for (const [index, message] of uniqErrors.entries()) {
      // eslint-disable-next-line no-await-in-loop
      await callErrorNotification(message, index);
    }
  };
};

export default useDelayedErrorNotifications;
