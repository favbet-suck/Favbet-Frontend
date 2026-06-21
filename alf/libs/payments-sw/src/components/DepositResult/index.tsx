import React, { useCallback, useEffect, useState } from 'react';
import { Camelized } from 'humps';
import { isString } from 'lodash-es';
import { isEmpty } from 'ramda';
import { Box, Overlay } from '@alf/uikit';
import {
  LOG_ACTIONS,
  logAction,
  logPostConversionTracking
} from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { CommonLoader } from '@namespace/common';
import { useHistory } from '@namespace/router';
import { useActiveWalletFields } from '@namespace/user/src/store';
import { DepositResponse } from '../../api/balance/types';
import { PaymentSystemResultForm } from '../../common/PaymentSystemResultForm';
import { PaymentSystemResultFormIframe } from '../../common/PaymentSystemResultFormIframe';
import { QRCodeDepositResult } from '../../common/QRCodeDepositResult';
import { RedirectMethods } from '../../constants/redirectMethods';
import { STORE_PROPS, usePaymentsStore } from '../../store';
import { TransactionResultIframe } from './components/TransactionResultIframe';

const { RESULT_DEPOSIT_DATA } = STORE_PROPS;

export const DepositResult = () => {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const resultDepositData = usePaymentsStore(RESULT_DEPOSIT_DATA);
  const { postConversionType } = useOtherSettings();
  const { replace } = useHistory();
  const { deposit } = useGeneralRoutes();
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);
  const { name, id } = useActiveWalletFields(['name', 'id']);

  const {
    data,
    redirectMethod = data?.redirectMethod,
    apiRedirectUrl = data?.redirectUrl,
    operationId,
    response,
    responseQuery: queryParams,
    depositResult
  } = (resultDepositData as Camelized<DepositResponse>) || {};
  const { requestUrl = '', body } = data || {};

  const formData = isEmpty(response) ? data?.formElements : response;

  const updateRedirectUrl = useCallback(
    (targetUrl: string) => {
      if (!isRedirecting && targetUrl !== redirectUrl) {
        setRedirectUrl(targetUrl);
      }
    },
    [isRedirecting, redirectUrl]
  );

  const onBackButtonEvent = useCallback(() => {
    updateRedirectUrl(deposit);
  }, [deposit, updateRedirectUrl]);

  useEffect(() => {
    window.addEventListener('popstate', onBackButtonEvent);
    return () => {
      window.removeEventListener('popstate', onBackButtonEvent);
    };
  }, [onBackButtonEvent]);

  useEffect(() => {
    if (redirectUrl && !isRedirecting) {
      setIsRedirecting(true);
      replace(redirectUrl);
    }
  }, [redirectUrl, isRedirecting, replace]);

  if (depositResult) {
    updateRedirectUrl(`${deposit}?depositResult=${depositResult}`);
    return null;
  }

  if (!resultDepositData) {
    updateRedirectUrl(deposit);
    return null;
  }

  const redirectFrom = () => {
    logAction(LOG_ACTIONS.DEPOSIT_REDIRECT, {
      status: 'Redirect received',
      name,
      id
    });
    logPostConversionTracking(LOG_ACTIONS.POST_DEPOSIT, postConversionType);

    return (
      <Box flex="1 0 100%" justify="center" align="center">
        <Overlay>
          <CommonLoader />
        </Overlay>
        <PaymentSystemResultForm
          formData={formData as Camelized<Record<string, unknown>>}
          action={apiRedirectUrl as string}
        />
      </Box>
    );
  };

  const fetchFormRedirectUrl = async () => {
    const url = new URL(requestUrl);
    url.search = new URLSearchParams(body as Record<string, string>).toString();

    window.location.replace(url);
  };

  switch (redirectMethod) {
    case RedirectMethods.RedirectIframe:
      logAction(LOG_ACTIONS.DEPOSIT_REDIRECT, {
        status: 'Redirect received',
        name,
        id
      });
      logPostConversionTracking(LOG_ACTIONS.POST_DEPOSIT, postConversionType);

      return <TransactionResultIframe src={apiRedirectUrl} />;
    case RedirectMethods.FormIframe:
      logAction(LOG_ACTIONS.DEPOSIT_REDIRECT, {
        status: 'Redirect received',
        name,
        id
      });
      logPostConversionTracking(LOG_ACTIONS.POST_DEPOSIT, postConversionType);

      return (
        <PaymentSystemResultFormIframe
          formData={formData as Camelized<Record<string, unknown>>}
          action={apiRedirectUrl as string}
        />
      );
    case RedirectMethods.RedirectUrl:
      logAction(LOG_ACTIONS.DEPOSIT_REDIRECT, {
        status: 'Redirect received',
        name,
        id
      });
      logPostConversionTracking(LOG_ACTIONS.POST_DEPOSIT, postConversionType);

      // eslint-disable-next-line no-case-declarations
      let url = apiRedirectUrl as string;
      if (queryParams) {
        url = `${apiRedirectUrl}?${queryParams}`;
      } else if (isString(formData) && formData.length) {
        url = `${apiRedirectUrl}?${formData}`;
      }
      window.location.replace(url);
      return null;
    case RedirectMethods.Redirect3ds:
      logPostConversionTracking(LOG_ACTIONS.POST_DEPOSIT, postConversionType);
      if (
        Object.values(formData as object).every(
          (i) => i === 'null' || i === null
        )
      ) {
        logAction(LOG_ACTIONS.DEPOSIT_REDIRECT, {
          status: 'Redirect received',
          name,
          id
        });
        window.location.replace(apiRedirectUrl as string);
        return null;
      }
      return redirectFrom();

    case RedirectMethods.RedirectForm:
      return redirectFrom();

    case 'redirect_qr_code':
      return (
        <QRCodeDepositResult
          formData={formData as Camelized<Record<string, unknown>>}
          operationId={String(operationId)}
        />
      );

    case RedirectMethods.RequestForm:
      fetchFormRedirectUrl();
      return null;

    case RedirectMethods.RedirectNone:
      logAction(LOG_ACTIONS.DEPOSIT_REDIRECT, {
        status: 'Redirect none',
        name,
        id
      });
      logPostConversionTracking(LOG_ACTIONS.POST_DEPOSIT, postConversionType);

      if (!depositResult) {
        updateRedirectUrl(deposit);
      }

      return null;

    default:
      logAction(LOG_ACTIONS.DEPOSIT_REDIRECT, {
        status: 'No redirect',
        name,
        id
      });
      logPostConversionTracking(LOG_ACTIONS.POST_DEPOSIT, postConversionType);

      updateRedirectUrl(deposit);

      return null;
  }
};
