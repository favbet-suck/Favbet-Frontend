import { useCallback, useState } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { editIban } from '../../api/editIban';

type ApiParams = {
  old: string;
  new: string;
  service_id: number;
};

const EDIT_IBAN_ERROR_CODES = {
  BLOCKED_BY_RISK: 'ext_pay_sys_err_9',
  IBAN_ALREADY_IN_USE: 'ext_pay_sys_err_13',
  USER_HAS_WITHDRAWAL_PENDING_OPERATIONS: 'ext_pay_sys_err_14'
};

const ERROR_MESSAGE_MAP = {
  [EDIT_IBAN_ERROR_CODES.BLOCKED_BY_RISK]:
    'web.personaloffice.withdrawal.iban.blocked.message',
  [EDIT_IBAN_ERROR_CODES.IBAN_ALREADY_IN_USE]:
    'web.personaloffice.withdrawal.iban.already.in.use.message',
  [EDIT_IBAN_ERROR_CODES.USER_HAS_WITHDRAWAL_PENDING_OPERATIONS]:
    'web.personaloffice.withdrawal.iban.pending.operations.message'
} as const;

const REQUIRED_IBAN_LENGTH = 21;

export const useEditIban = () => {
  const [isFetching, setIsFetching] = useState(false);
  const { errorNotification, successNotification } = useNotifications();
  const { t } = useI18n();
  const updateIban = useCallback(
    async (params: ApiParams) => {
      if (params?.new.length !== REQUIRED_IBAN_LENGTH) {
        errorNotification(
          t('web.personaloffice.withdrawal.iban.failure.message')
        );
        return null;
      }

      setIsFetching(true);
      const [requestError, result] = await asyncAttempt(editIban, params);

      if (requestError) {
        const error =
          ERROR_MESSAGE_MAP[requestError.errorCode] ||
          'web.personaloffice.withdrawal.iban.failure.message';
        errorNotification(t(error));
      } else {
        successNotification(
          t('web.personaloffice.withdrawal.iban.success.message')
        );
      }
      setIsFetching(false);
      return result;
    },
    [errorNotification, successNotification, t]
  );

  return {
    isFetching,
    updateIban
  };
};
