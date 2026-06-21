import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import { useGeneralRoutes } from '@namespace/cms';
import { asyncAttempt, formatAsUriParameters } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { NOTIFICATION_TYPES, useNotifications } from '@namespace/notifications';
import {
  RedirectMethods,
  useWithdraw,
  useWithdrawHandlers
} from '@namespace/payments-sw';
import { useHistory } from '@namespace/router';
import { PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL } from '../../constants';

export const useWithdrawFiat = ({
  isNeedRedirect = true,
  setRedirectUrl = () => {}
}) => {
  const { language } = useI18n();
  const { customNotification } = useNotifications();
  const { withdrawResult } = useGeneralRoutes();
  const { replace } = useHistory();

  const { onWithdraw, setResultData, isFetching, resultData } = useWithdraw();
  const { handleError } = useWithdrawHandlers();

  const onError = useCallback(
    (errorCode) => {
      if (errorCode !== PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL) {
        handleError(errorCode);
      } else {
        customNotification({
          notificationType: NOTIFICATION_TYPES.WITHDRAWAL_LIMIT,
          timeout: null
        });
      }
    },
    [customNotification, handleError]
  );

  const onSuccess = useCallback(
    (queryParams) => {
      if (isNeedRedirect) {
        const withdrawURL = isEmpty(queryParams)
          ? withdrawResult
          : `${withdrawResult}/?${formatAsUriParameters({ ...queryParams }, true)}`;
        replace(withdrawURL);
      }
    },
    [replace, withdrawResult, isNeedRedirect]
  );

  const withdrawFiat = useCallback(
    async ({ queryParams, onSuccessWithdrawFiat, ...restData }) => {
      const payload = {
        ...restData,
        lang: language,
        isNodePayments: true
      };

      const onSuccessWithdraw = () => {
        onSuccess(queryParams);
      };

      const [, result] = await asyncAttempt(
        onWithdraw,
        payload,
        onSuccessWithdraw,
        onError
      );
      if (result.data.redirectUrl) {
        setRedirectUrl(result.data.redirectUrl);
      }

      if (
        onSuccessWithdrawFiat &&
        [RedirectMethods.RedirectNone, RedirectMethods.RedirectUrl].includes(
          result.data.redirectMethod
        )
      ) {
        onSuccessWithdrawFiat({ redirectUrl: result.data.redirectUrl });
      }
    },

    [language, onError, onSuccess, onWithdraw, setRedirectUrl]
  );

  return { withdrawFiat, setResultData, onError, resultData, isFetching };
};
