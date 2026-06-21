import { isNull, isNumber } from 'lodash-es';
import { asyncAttempt } from '@namespace/helpers';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import { deposit, withdraw } from '../api/balance';
import { DepositParams, WithdrawParams } from '../api/balance/types';
import { getIsFirstDepositDone } from '../api/getIsFirstDepositDone';
import { getRecommendedDepositAmount } from '../api/getRecommendedDepositAmount';
import { getBalance as getMoneyboxBalance } from '../api/moneybox';
import { addToken, getTokens, updateToken } from '../api/tokens';
import {
  AvePayPaymentTokenObject,
  CryptoPaymentTokenObject,
  GetaPayIbanPaymentTokenObject,
  IMPSPaymentTokenObject,
  MisPhoneTokenObject,
  MisrBankCardTokenObject,
  MisrIbanTokenObject,
  PaymentTokenObject,
  PayportPaymentTokenObject,
  RixusPaymentTokenObject
} from '../api/tokens/types';
import type { ApplePayScriptInjectionStatus } from '../types/applePay';
import { PaymentType, ResultDepositData } from '../types/common';
import { CryptoLimits } from '../types/cryptoLimits';
import { Network } from '../types/network';
import { PaymentMethodId } from '../types/paymentMethodId';
import { NormalizedPaymentMethods } from '../utils/normalizePaymentMethods';
import { NormalizedPaymentServices } from '../utils/normalizePaymentServices';
import { STORE_PROPS } from './constants';
import { type PaymentsState, usePaymentsStore } from './store';

export const actionsCreator = ({
  setState,
  getState
}: BaseStore<PaymentsState>) => ({
  GET_SW_CONFIG: (paymentServices: NormalizedPaymentServices) => {
    setState({
      [STORE_PROPS.PAYMENT_SERVICES]: paymentServices,
      [STORE_PROPS.IS_PAYMENT_SERVICES_LOADED]: true
    });
  },
  GET_USER_TOKENS: async (
    serviceId: number,
    paymentType: PaymentType,
    isNeedSuccessDeposit = true
  ) => {
    const requestParams = { service_id: serviceId };
    const isForWithdraw =
      paymentType === 'withdraw' ||
      paymentType === ('withdrawFiat' as PaymentType);

    const isForFiat =
      paymentType === ('withdrawFiat' as PaymentType) ||
      paymentType === ('depositFiat' as PaymentType);

    const withdrawRequestParams = {
      ...requestParams,
      only_for_withdraw: isNeedSuccessDeposit,
      statuses: isForWithdraw
    };
    const tokens = await getTokens(
      (isForWithdraw && withdrawRequestParams) || requestParams,
      isForFiat
    );

    const { activePaymentType } = getState();
    const isPaymentTypeChanged = paymentType !== activePaymentType;

    if (isPaymentTypeChanged) {
      return;
    }

    const response = tokens?.data || [];
    const userTokens = response.map(({ statuses = {}, ...itemProps }) => ({
      hasNtf: statuses.docRequested,
      ...itemProps
    }));

    setState({
      [STORE_PROPS.USER_TOKENS]: userTokens
    });
  },
  UPDATE_USER_TOKEN: async (
    serviceId: number,
    paymentToken: string,
    tokenObj: PaymentTokenObject
  ) => {
    const res = await updateToken({
      serviceId,
      data: { paymentToken, paymentTokenObject: tokenObj }
    });
    return res?.response;
  },
  ADD_USER_TOKEN: async (
    serviceId: number,
    token:
      | string
      | RixusPaymentTokenObject
      | IMPSPaymentTokenObject
      | GetaPayIbanPaymentTokenObject
      | AvePayPaymentTokenObject
      | CryptoPaymentTokenObject
      | PayportPaymentTokenObject
      | MisPhoneTokenObject
      | MisrBankCardTokenObject
      | MisrIbanTokenObject,
    tokenType: string,
    extPaySysVersion: string
  ) => {
    const { activePaymentType } = getState();

    const isForFiat =
      activePaymentType === ('withdrawFiat' as PaymentType) ||
      activePaymentType === ('depositFiat' as PaymentType);

    const data =
      tokenType === 'custom' && isNumber(token)
        ? { paymentTokenObject: { accountId: token } }
        : { [tokenType]: token };

    const res = await addToken({
      params: {
        service_id: serviceId,
        data
      },
      isNodePayments: isForFiat,
      extPaySysVersion
    });

    // TODO: Consider updating the token value in the store according to the API
    //  response in order to avoid an additional request to the API service for updating the token list.
    return res?.data;
  },
  CLEAR_USER_TOKENS: () => {
    setState({ [STORE_PROPS.USER_TOKENS]: [] });
  },
  DEPOSIT: async (params: DepositParams) => {
    const resultDepositData = await deposit(params);

    setState({ [STORE_PROPS.RESULT_DEPOSIT_DATA]: resultDepositData });

    return resultDepositData;
  },
  WITHDRAW: async (params: WithdrawParams) => {
    const resultWithdrawData = await withdraw(params);

    setState({ [STORE_PROPS.RESULT_DEPOSIT_DATA]: resultWithdrawData });

    return resultWithdrawData;
  },
  SET_ACTIVE_SERVICE: (activeServiceId: number) => {
    setState({ [STORE_PROPS.ACTIVE_SERVICE_ID]: activeServiceId });
  },
  SET_ACTIVE_PAYMENT_TYPE: (activePaymentType: PaymentType) => {
    setState({ [STORE_PROPS.ACTIVE_PAYMENT_TYPE]: activePaymentType });
  },
  GET_RECOMMENDED_DEPOSIT_AMOUNT: async () => {
    const [error, payload] = await asyncAttempt(getRecommendedDepositAmount);

    if (!error && payload?.customData?.depositAmount) {
      setState({
        [STORE_PROPS.RECOMMENDED_DEPOSIT_AMOUNT]:
          payload.customData.depositAmount
      });
    }
  },
  SET_DEPOSIT_RESULT: (resultDepositData: ResultDepositData) => {
    setState({ [STORE_PROPS.RESULT_DEPOSIT_DATA]: resultDepositData });
  },
  GET_MONEYBOX_BALANCE: async () => {
    const [error, payload] = await asyncAttempt(getMoneyboxBalance);

    if (!error && payload) {
      setState({ [STORE_PROPS.MONEYBOX_BALANCE]: payload });
    }
  },
  SET_ACTIVE_NETWORK: ({
    activeNetwork,
    networks = []
  }: {
    activeNetwork: string;
    networks: Network[];
  }) => {
    setState((state) => {
      const { paymentServices, activePaymentType, activeServiceId } = state;

      if (isNull(activePaymentType) || isNull(activeServiceId)) {
        return state;
      }

      const currentNetwork = networks.find(
        ({ network }) => network === activeNetwork
      );
      return {
        [STORE_PROPS.PAYMENT_SERVICES]: {
          ...paymentServices,
          [activePaymentType]: {
            ...paymentServices?.[activePaymentType],
            data: {
              ...paymentServices?.[activePaymentType]?.data,
              [activeServiceId]: {
                ...paymentServices?.[activePaymentType]?.data?.[
                  activeServiceId
                ],
                activeNetwork: currentNetwork
              }
            }
          }
        }
      };
    });
  },

  SET_CRYPTO_LIMITS: (limits: CryptoLimits) => {
    setState({ [STORE_PROPS.CRYPTO_LIMITS]: limits });
  },
  SET_IS_SERVICE_ALLOWED: (allowenceData: {
    isAllowed: boolean;
    providers: Record<string, boolean>;
  }) => {
    setState({
      [STORE_PROPS.IS_SERVICE_ALLOWED]: { ...allowenceData, isLoaded: true }
    });
  },
  GET_IS_FIRST_DEPOSIT_DONE: async (userId: number) => {
    const isFirstDepositDone = await getIsFirstDepositDone(userId);

    setState({
      [STORE_PROPS.IS_FIRST_DEPOSIT_DONE]: isFirstDepositDone
    });
  },
  SET_APPLE_PAY_SCRIPT_INJECTION_STATUS: (
    status: ApplePayScriptInjectionStatus
  ) => {
    setState({
      [STORE_PROPS.APPLE_PAY_SCRIPT_INJECTION_STATUS]: status
    });
  },

  SET_PAYMENT_METHODS: (paymentMethods: NormalizedPaymentMethods) => {
    setState({
      [STORE_PROPS.PAYMENT_METHODS]: paymentMethods,
      [STORE_PROPS.IS_PAYMENT_METHODS_LOADED]: true
    });
  },

  SET_ACTIVE_PAYMENT_METHOD: ({
    paymentMethodId,
    tokenServiceId
  }: {
    paymentMethodId: PaymentMethodId;
    tokenServiceId: number | null;
  }) => {
    setState({
      [STORE_PROPS.ACTIVE_PAYMENT_METHOD_ID]: paymentMethodId,
      [STORE_PROPS.ACTIVE_SERVICE_ID]: tokenServiceId
    });
  }
});

export const paymentsActions = makeActions(actionsCreator, usePaymentsStore);
