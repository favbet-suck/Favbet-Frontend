import { useCallback, useState } from 'react';
import { Camelized } from 'humps';
import { isEmpty } from 'lodash-es';
import { FE_TESTS_VARIANTS, useFETest } from '@namespace/ab-test';
import {
  callGtmEvent,
  DEPOSIT_STATUSES,
  GTM_EVENT,
  LOG_ACTIONS,
  logAction,
  useLogAmplitude
} from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  formatAsUriParameters,
  getSessionStorageValue,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue
} from '@namespace/helpers';
import { useI18n, useLocation } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useHistory, useNavigate, useSearchParams } from '@namespace/router';
import {
  useGetCurrentCurrency,
  userActions,
  useUserStore
} from '@namespace/user/src/store';
import { DepositResponse } from '../../api/balance/types';
import {
  PAYMENT_SERVICE_IDS,
  V2_TRANSACTION_ENDPOINT_SIDS
} from '../../constants';
import { RedirectMethods } from '../../constants/redirectMethods';
import { paymentsActions, STORE_PROPS, usePaymentsStore } from '../../store';
import { ApiError } from '../../types/apiError';
import { PaymentMethodId } from '../../types/paymentMethodId';
import { formatErrorMessage, formatSuccessMessage } from '../../utils';
import { useGetRecommendedDepositAmount } from '../useGetRecommendedDepositAmount';
import { useIsCurrencyUahAndNotVipUser } from '../useIsCurrencyUahAndNotVipUser';
import { useLastDepositAmount } from '../useLastDepositAmount';
import { useLogDepositAnalytics } from '../useLogDepositAnalytics';
import { useNativeDeposit } from '../useNativeDeposit';
import { usePaymentMode } from '../usePaymentMode';

const { DEPOSIT, SET_DEPOSIT_RESULT } = paymentsActions;
const { INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS } = userActions;

const NAVIGATE_REDIRECT_METHODS: RedirectMethods[] = [
  RedirectMethods.RedirectIframe,
  RedirectMethods.Redirect3ds,
  RedirectMethods.RedirectUrl
];

// type guard function
const isNavigateRedirectMethod = (
  method: RedirectMethods | undefined
): boolean => {
  return method !== undefined && NAVIGATE_REDIRECT_METHODS.includes(method);
};

type OnDepositData = {
  amount?: string | number;
  phone?: string;
  paymentToken?: string;
  cardHash?: string;
  isNodePayments?: boolean;
  voucherAmount?: number;
  screenHeight?: number;
  screenWidth?: number;
  serviceId?: number;
  voucherId?: string;
  queryParams?: object;
  paymentMethod?: string;
  currency?: string;
  version?: string;
  paymentMethodId?: PaymentMethodId;
};

export type OnDeposit = (
  data: OnDepositData,
  successMessage?: string,
  isDepositResultPage?: boolean,
  onSuccess?: () => void
) => Promise<Camelized<DepositResponse> | null>;

export type OnDepositParams = Parameters<OnDeposit>;

export const getTransactionEndpointConfig = (
  activeServiceId: number,
  isPaymentMethodMode: boolean,
  isCrypto?: boolean
) => {
  return V2_TRANSACTION_ENDPOINT_SIDS.includes(activeServiceId) ||
    (isPaymentMethodMode && !isCrypto)
    ? { version: 'v2', isNodePayments: true }
    : {};
};

export const useDeposit = ({
  disableBodyAffection = false
}: {
  disableBodyAffection?: boolean;
} = {}) => {
  const { depositResult, successfulDeposit, unsuccessfulDeposit } =
    useGeneralRoutes();
  const { t, language } = useI18n();
  const { errorNotification, successNotification } = useNotifications();
  const [isFetching, setIsFetching] = useState(false);
  const { replace } = useHistory();
  const navigate = useNavigate();
  const { search } = useLocation();
  const activeServiceId = usePaymentsStore(STORE_PROPS.ACTIVE_SERVICE_ID);
  const { id, countOfSuccessfulDeposits = 0 } = useUserStore([
    'id',
    'countOfSuccessfulDeposits'
  ]);
  const currency = useGetCurrentCurrency();
  const logDepositAnalytics = useLogDepositAnalytics();
  const { isPaymentMethodMode, isPaymentServiceMode } = usePaymentMode();

  const searchParams = useSearchParams();
  const { popup } = searchParams;

  const { getRecommendedDepositAmount } = useGetRecommendedDepositAmount();
  const { updateLastDepAmount } = useLastDepositAmount();
  const prevPage = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );
  const {
    isEnableDepositSourceURL = false,
    payments = {},
    isSetQueryToStorageOnDeposit = false
  } = useOtherSettings();
  const { transactionNotifications = {} } = payments;

  const variant = useFETest(FE_TESTS_VARIANTS.PRESET_DEPOSIT_UAH);
  const isCurrencyUahAndNotVipUser = useIsCurrencyUahAndNotVipUser();
  const { onDeposit: onNativeDeposit } = useNativeDeposit({
    disableBodyAffection
  });
  const logAmplitude = useLogAmplitude();

  const onDeposit: OnDeposit = useCallback(
    async (
      data,
      successMessage = '',
      isDepositResultPage = true,
      onSuccess = () => {}
    ) => {
      const { isNodePayments, queryParams = {} } = data;
      try {
        setIsFetching(true);
        const isNativeFlow = PAYMENT_SERVICE_IDS.APPLE_PAY_DIRECT.includes(
          activeServiceId as number
        );

        const isAbon = PAYMENT_SERVICE_IDS.ABON.includes(
          activeServiceId as number
        );
        const paymentTokenType = isAbon ? 'couponCode' : 'paymentToken';

        const deposit = isNativeFlow ? onNativeDeposit : DEPOSIT;
        const endpointConfig = getTransactionEndpointConfig(
          activeServiceId as number,
          isPaymentMethodMode
        );

        SET_DEPOSIT_RESULT(null);
        const result = (await deposit({
          amount: data.amount as string,
          phone: data.phone,
          [paymentTokenType]: data.paymentToken,
          cardHash: data.cardHash,
          serviceId: isPaymentServiceMode ? activeServiceId : undefined,
          paymentMethodId: isPaymentMethodMode
            ? data.paymentMethodId
            : undefined,
          lang: language,
          userId: id,
          isNodePayments: isNodePayments as boolean,
          screenHeight: data?.screenHeight,
          screenWidth: data?.screenWidth,
          voucherId: data?.voucherId,
          ...(data?.version ? { version: data.version } : {}),
          ...(data?.currency ? { currency: data.currency } : {}),
          ...(data?.paymentMethod ? { paymentMethod: data.paymentMethod } : {}),
          ...(data?.serviceId ? { serviceId: data.serviceId } : {}),
          ...endpointConfig
        })) as Camelized<DepositResponse>;

        await onSuccess();

        if (data.amount) {
          updateLastDepAmount(String(data.amount));
        }

        getRecommendedDepositAmount();
        INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS();

        callGtmEvent(GTM_EVENT.DEPOSIT, {
          event_category: 'Account',
          event_label: `Deposit_${activeServiceId}`
        });
        logAction(LOG_ACTIONS.DEPOSIT, {});
        if (isSetQueryToStorageOnDeposit) {
          setSessionStorageValue(
            SESSION_STORAGE_KEYS.PREV_PAGE_BEFORE_DEPOSIT_QUERY,
            search
          );
        }
        setSessionStorageValue(SESSION_STORAGE_KEYS.FROM_DEPOSIT, 1);
        setSessionStorageValue(SESSION_STORAGE_KEYS.DEPOSIT_DATA, {
          amount: data.amount || data.voucherAmount,
          currency,
          serviceId: activeServiceId,
          userId: id,
          prevCountOfSuccessfulDeposits: countOfSuccessfulDeposits,
          ...(result?.operationId || result?.data?.operationId
            ? {
                transactionId: result?.operationId || result?.data?.operationId
              }
            : {})
        });

        logAmplitude({
          actionName: LOG_ACTIONS.DEPOSIT_CLICK_DEPOSIT_BTN,
          attributes: {
            ...(data.amount && {
              amount: data.amount
            })
          }
        });

        if (
          isEnableDepositSourceURL &&
          ![successfulDeposit, unsuccessfulDeposit].some((page) =>
            prevPage?.includes(page)
          )
        ) {
          setSessionStorageValue(
            SESSION_STORAGE_KEYS.PREV_PAGE_BEFORE_DEPOSIT,
            prevPage
          );
        }

        if (variant && isCurrencyUahAndNotVipUser) {
          logAction(LOG_ACTIONS.AB_TEST_PRESET_DEPOSIT_UAH, {
            userId: id,
            amount: data.amount
          });
        }

        const { redirectMethod } = result;
        const { redirectMethod: redirectMethodNew } = result?.data ?? {}; // Please remove this line after applying changes from FPS-3115

        if (successMessage && !transactionNotifications.enabled) {
          if (isDepositResultPage && !redirectMethod) {
            logDepositAnalytics({
              depositStatus: DEPOSIT_STATUSES.COMPLETED
            });
          }
          successNotification(t(formatSuccessMessage(result, successMessage)));
        }
        if (
          isDepositResultPage &&
          !(isNativeFlow && popup === 'quickDeposit') // temporary for UA13
        ) {
          const depositURL = isEmpty(queryParams)
            ? depositResult
            : `${depositResult}/?${formatAsUriParameters({ ...queryParams }, true)}`;

          // TODO: check logic navigate and replace. Are you sure about this, mb use only navigate
          if (isNavigateRedirectMethod(redirectMethod || redirectMethodNew)) {
            navigate(depositURL);
          } else {
            replace(depositURL);
          }
        }
        if (isAbon && !isDepositResultPage) {
          replace(successfulDeposit);
        }

        return result as Camelized<DepositResponse>;
      } catch (response) {
        const { errorCode } = response as ApiError;
        errorNotification(t(formatErrorMessage(errorCode)));
      } finally {
        setIsFetching(false);
      }
      return null;
    },
    [
      activeServiceId,
      onNativeDeposit,
      language,
      id,
      getRecommendedDepositAmount,
      INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS,
      currency,
      countOfSuccessfulDeposits,
      logAmplitude,
      isEnableDepositSourceURL,
      successfulDeposit,
      unsuccessfulDeposit,
      variant,
      isCurrencyUahAndNotVipUser,
      transactionNotifications.enabled,
      updateLastDepAmount,
      prevPage,
      successNotification,
      t,
      logDepositAnalytics,
      replace,
      navigate,
      depositResult,
      replace,
      errorNotification,
      isPaymentMethodMode
    ]
  );

  return {
    onDeposit,
    isFetching
  };
};
