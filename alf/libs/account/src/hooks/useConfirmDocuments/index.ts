import { useCallback, useEffect, useState } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { asyncAttempt, AsyncError } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  confirmDocuments,
  getDocVerificationFormUrl,
  getVerificationOptions
} from '@namespace/user';
import { useDocumentsStatus, useUserStore } from '@namespace/user/src/store';
import { VerificationJumioOption } from './utils/hasJumioMethod';
import type {
  VerificationOption,
  VerificationUIType
} from './utils/parseOptionsResponse';
import {
  getJumioModeMethods,
  hasJumioMethod,
  parseOptionsResponse as parseOptionsResponseUtil
} from './utils';

export * from './constants';

export const KYCAID_SERVICE_ID = 2;
export const BANK_ID_DOC_TYPE_ID = -1;
const DIIA_DOC_TYPE_ID = -2;
const MAKE_PHOTO_TYPE_ID = 1;

type ConfirmDocumentsResponse = {
  apiRedirectUrl: string;
};

type VerificationFormUrlSuccess = {
  status: 'ok';
  response: {
    redirect_link: string;
  };
};

type VerificationFormUrlError = {
  status: 'error';
  error?: {
    message?: string;
  };
  response?: {
    message?: string;
  };
};

type VerificationFormUrlResponse =
  | VerificationFormUrlSuccess
  | VerificationFormUrlError;

type VerificationOptionsAPIResponse =
  | { status: 'ok'; response: VerificationOption[] }
  | { status: 'error'; error: { message: string } };

type ConfirmDocumentsHookProps = {
  shouldFetchOptions?: boolean;
  parseOptionsResponse?: (
    options: VerificationOption[],
    docTypeId: number
  ) => VerificationUIType[] | undefined;
  urlSuccess?: string;
  urlFailure?: string;
};

type DocVerificationArgs = {
  language: string;
  documentNumber: string;
  documentTypeId?: number;
  country?: string;
  serviceId: number;
  email: string;
  urlSuccess: string;
  urlFailure: string;
  consentAccepted?: boolean;
  countryId?: string | number;
  urlType?: string;
  isNewURL?: boolean;
};

type ResultBase = {
  isFetching: boolean;
  verificationOption: VerificationUIType[] | undefined;
};

type JumioResult = ResultBase & {
  fetchFormUrl: () => Promise<string>;
};

type NormalResult = ResultBase & {
  fetchFormUrl: (consentAccepted: boolean) => Promise<string>;
  fetchBankIDFormUrl: (opts?: {
    hasDocumentTypeId?: boolean;
  }) => Promise<string>;
  fetchDiiaFormUrl: () => Promise<string>;
  fetchMakePhotoFormUrl: () => Promise<string>;
  fetchMakeVideoFormUrl: () => Promise<string>;
  fetchKycaidFormUrl: () => Promise<string>;
  getUrl: () => Promise<string>;
};

export const useConfirmDocuments = ({
  shouldFetchOptions,
  parseOptionsResponse = parseOptionsResponseUtil,
  urlSuccess,
  urlFailure
}: ConfirmDocumentsHookProps = {}): JumioResult | NormalResult => {
  const [isFetching, setIsFetching] = useState(false);
  const [options, setOptions] = useState<VerificationOption[]>([]);

  const { errorNotification } = useNotifications();
  const { isDesktop } = useDeviceStore();

  const { t, language } = useI18n();
  const { document, countryId } = useDocumentsStatus();
  const { documentNumber, documentTypeId, citizenship, documentCountry } =
    document;

  const { verificationDocumentsSuccess, verificationDocumentsFailure } =
    useGeneralRoutes();

  const email = useUserStore('email');

  const { origin } = window.location;
  const successUrl = urlSuccess ?? `${origin}${verificationDocumentsSuccess}`;
  const failureUrl = urlFailure ?? `${origin}${verificationDocumentsFailure}`;

  const handleError = useCallback(() => {
    setIsFetching(false);
  }, []);

  const fetchOptions = useCallback(
    async (code: string | number) => {
      const [error, result] = await asyncAttempt<
        AsyncError,
        VerificationOptionsAPIResponse,
        [{ countryCode: string | number }]
      >(getVerificationOptions, { countryCode: code });

      if (error) {
        errorNotification(error.message);
        setOptions([]);
        return;
      }

      if (result.status === 'error') {
        setOptions([]);
        errorNotification(
          result.error.message ?? t('accountingMessages.undefined')
        );
        return;
      }

      setOptions(result.response || []);
    },
    [errorNotification]
  );

  useEffect(() => {
    if (shouldFetchOptions && (citizenship || countryId)) {
      fetchOptions(citizenship ?? countryId);
    }
  }, [shouldFetchOptions, fetchOptions, citizenship, countryId]);

  const confirmDocumentsTyped = confirmDocuments as unknown as (args: {
    citizenship: string;
    documentTypeId: number;
    documentNumber: string;
    language: string;
  }) => Promise<ConfirmDocumentsResponse>;

  const fetchJumioFormURL = useCallback(async (): Promise<string> => {
    setIsFetching(true);

    const [error, result] = await asyncAttempt<
      AsyncError,
      ConfirmDocumentsResponse,
      [
        {
          citizenship: string;
          documentTypeId: number;
          documentNumber: string;
          language: string;
        }
      ]
    >(confirmDocumentsTyped, {
      citizenship,
      documentTypeId,
      documentNumber,
      language
    });

    if (error) {
      errorNotification(t(`accountingMessages.${error.errorCode}`));
      handleError();
      return '';
    }

    setIsFetching(false);
    return result.apiRedirectUrl;
  }, [
    handleError,
    language,
    documentNumber,
    errorNotification,
    t,
    citizenship,
    documentTypeId
  ]);

  const getDocVerificationFormUrlTyped =
    getDocVerificationFormUrl as unknown as (
      args: DocVerificationArgs
    ) => Promise<VerificationFormUrlResponse>;

  const fetchFormUrl = useCallback(
    async (consentAccepted: boolean): Promise<string> => {
      setIsFetching(true);

      const [err, result] = await asyncAttempt<
        AsyncError,
        VerificationFormUrlResponse,
        [DocVerificationArgs]
      >(getDocVerificationFormUrlTyped, {
        language,
        documentNumber,
        documentTypeId,
        country: documentCountry,
        serviceId: KYCAID_SERVICE_ID,
        email,
        urlSuccess: successUrl,
        urlFailure: failureUrl,
        consentAccepted,
        countryId: countryId as string | number | undefined
      });

      setIsFetching(false);

      if (err) {
        errorNotification('Something went wrong');
        return '';
      }

      if (result.status === 'ok') {
        return result.response.redirect_link;
      }

      const errorMessage = result.error?.message ?? result.response?.message;

      if (errorMessage) {
        errorNotification(errorMessage);
      }

      return '';
    },
    [
      language,
      documentNumber,
      documentTypeId,
      documentCountry,
      email,
      successUrl,
      failureUrl,
      countryId,
      errorNotification
    ]
  );

  const makeFormURLFetcher = useCallback(
    async (
      opts: { type?: number; urlType?: string; isNewURL?: boolean } = {}
    ): Promise<string> => {
      const { type, urlType } = opts;
      setIsFetching(true);

      const [err, result] = await asyncAttempt<
        AsyncError,
        VerificationFormUrlResponse,
        [DocVerificationArgs]
      >(getDocVerificationFormUrlTyped, {
        countryId: countryId as string | number | undefined,
        documentTypeId: type,
        documentNumber,
        email,
        language,
        serviceId: KYCAID_SERVICE_ID,
        urlFailure: failureUrl,
        urlSuccess: successUrl,
        urlType
      });

      setIsFetching(false);

      if (err) {
        errorNotification('Something went wrong');
        return '';
      }

      if (result.status === 'ok') {
        return result.response.redirect_link;
      }

      const errorMessage = result.error?.message ?? result.response?.message;

      if (errorMessage) {
        errorNotification(errorMessage);
      }

      return '';
    },
    [
      countryId,
      documentNumber,
      email,
      language,
      failureUrl,
      successUrl,
      errorNotification
    ]
  );

  const fetchBankIDFormUrl = useCallback(
    ({ hasDocumentTypeId = true }: { hasDocumentTypeId?: boolean } = {}) => {
      const type = hasDocumentTypeId ? BANK_ID_DOC_TYPE_ID : undefined;
      return makeFormURLFetcher({ type });
    },
    [makeFormURLFetcher]
  );

  const fetchDiiaFormUrl = useCallback(() => {
    const urlType = isDesktop ? 'app' : 'web';

    return makeFormURLFetcher({
      type: DIIA_DOC_TYPE_ID,
      urlType
    });
  }, [makeFormURLFetcher, isDesktop]);

  const fetchKycaidFormUrl = useCallback(
    () => makeFormURLFetcher({ type: undefined, isNewURL: true }),
    [makeFormURLFetcher]
  );

  const fetchMakePhotoFormUrl = useCallback(
    () => makeFormURLFetcher({ type: MAKE_PHOTO_TYPE_ID }),
    [makeFormURLFetcher]
  );

  const fetchMakeVideoFormUrl = useCallback(
    () => makeFormURLFetcher({ type: undefined }),
    [makeFormURLFetcher]
  );

  const isJumioModeActive = hasJumioMethod(
    options as unknown as VerificationJumioOption[]
  );

  if (shouldFetchOptions && isJumioModeActive) {
    return {
      isFetching,
      fetchFormUrl: fetchJumioFormURL,
      verificationOption: getJumioModeMethods(documentTypeId, citizenship)
    };
  }

  return {
    isFetching,
    fetchFormUrl,
    fetchBankIDFormUrl,
    fetchDiiaFormUrl,
    fetchMakePhotoFormUrl,
    fetchMakeVideoFormUrl,
    fetchKycaidFormUrl,
    getUrl: fetchJumioFormURL,
    verificationOption: parseOptionsResponse(options, documentTypeId)
  };
};
