import { camelizeKeys } from 'humps';
import {
  dec,
  evolve,
  inc,
  lensPath,
  lensProp,
  mergeLeft,
  over,
  set
} from 'ramda';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import {
  asyncAttempt,
  COOKIES_KEYS,
  getCookie,
  LOCAL_STORAGE_KEYS,
  setLocalStorageValue,
  tryParseJson
} from '@namespace/helpers';
import { makeActions } from '@namespace/helpers-store';
import { getLimits } from '@namespace/responsible-gambling/src/api/limits';
import { responsibleGamblingActions } from '@namespace/responsible-gambling/src/store/actions';
import { socketSend } from '@namespace/socket';
import {
  acceptNewPolicy,
  authViaSocial,
  changeUser,
  checkIsVideoAvailable,
  createBankAccount,
  deleteBankAccount,
  getBankAccounts,
  getUser,
  loginUser,
  logoutUser,
  quickBetSet,
  setUserCryptoWallets,
  setUserFiatWallets,
  setUserNotifications,
  telegramAuth,
  updateBankAccount,
  updatePhone,
  uploadDocuments
} from '../api';
import {
  BONUS_PAYMENT_SERVICE_CURRENCY,
  CRYPTO_WALLET_TYPE,
  CURRENCY_FIELDS,
  USER_ROLES
} from '../constants';
import { configureWallets } from '../utils/configureWallets';
import { getIsDefaultRegisteredUser } from '../utils/getIsDefaultRegisteredUser';
import { getIsVipUser } from '../utils/getIsVipUser';
import { normalizeAccountStatuses } from '../utils/normalizeAccountStatuses';
import { normalizeUserData } from '../utils/normalizeUserData';
import { normalizeVipStatuses } from '../utils/normalizeVipStatuses';
import { parseBTagParam } from '../utils/parseBTagParam';
import { initialState, useUserStore } from './store';

const { FETCH_LIMITS } = responsibleGamblingActions;

export const actionsCreator = ({ setState, getState }) => ({
  // region Counters
  SET_MESSAGES_COUNT: (messagesCount) =>
    setState(set(lensPath(['counters', 'messagesCount']), messagesCount)),

  SET_COUNTERS: (counters) =>
    setState(over(lensProp('counters'), mergeLeft(counters))),
  // endregion Counters

  // region Phone
  // todo merge with SET_PHONE and merge both useUpdatePhoneNumber hooks
  UPDATE_PHONE: async ({ userId, phone }) => {
    await updatePhone(phone, userId);

    setState({ phoneNumber: phone });
  },

  PHONE_VERIFY: ({ phoneNumber = '' }) =>
    socketSend({
      cmd: 'accounting/user_phone_verify',
      ...(phoneNumber && {
        data: {
          phone: phoneNumber
        }
      })
    }).then(camelizeKeys),

  PHONE_CONFIRM: async ({ sessionId, confirmCode, phone }) => {
    const response = await socketSend({
      cmd: 'accounting/user_phone_confirm',
      data: {
        confirm_code: Number(confirmCode),
        session_id: sessionId
      }
    });

    if (!response.error) {
      setState(set(lensPath(['accountStatuses', 'isPhoneVerified']), true));

      userActions.SET_PHONE(phone);
    }

    return response;
  },

  // reducer
  SET_PHONE: (phoneNumber) => setState({ phoneNumber }),
  // endregion Phone

  // region Login / Fetch / Logout
  FETCH_LOGIN: ({
    username,
    password,
    captcha,
    type = 'email',
    affiliateParams,
    reCaptchaData
  }) =>
    loginUser({
      type,
      username,
      password,
      captcha,
      affiliateParams,
      reCaptchaData
    }),

  TELEGRAM_AUTH: async (token) => telegramAuth({ token }),

  AUTH_VIA_SOCIAL: async ({
    type,
    token,
    authType,
    welcomePackId,
    country,
    language,
    timezone,
    tokenType,
    optionalWalletCurrency,
    optionalBettingCurrency
  }) =>
    authViaSocial({
      type,
      token,
      authType,
      welcomePackId,
      country,
      language,
      timezone,
      tokenType,
      optionalWalletCurrency,
      optionalBettingCurrency
    }),

  FETCH_USER_DATA: async () => {
    setState({ isUserDataLoading: true });

    const ssid = getCookie(COOKIES_KEYS.PHPSESSID);
    const [e, data] = await asyncAttempt(getUser, { ssid });

    setState({ isUserDataLoading: false });

    if (e) {
      setState({ userInfoLoaded: true });
      throw e; // important! needed for bug with different sessions in socket
    }

    const user = normalizeUserData(data.data);

    userActions.SET_USER(user);

    FETCH_LIMITS().catch((error) => {
      console.error('Failed to fetch limits', error);
    });

    return user;
  },

  FETCH_USER_DATA_FOR_WIDGET: async () => {
    const data = await socketSend({
      cmd: 'do_proto_v1', // todo 'accounting/login'
      data: { query: { user: {} } }
    });

    if (data?.data?.user?.id) {
      userActions.SET_USER(camelizeKeys(data.data.user));
    }

    setState({ userInfoLoaded: true });
  },

  FETCH_LOGOUT: async (id) => {
    setState({ isLoggingOut: true });

    await logoutUser(id);
  },

  SET_USER_INFO_LOADED: (payload) => {
    setState({ userInfoLoaded: payload });
  },

  // reducer
  SET_USER: (payload) => {
    const state = getState();

    const {
      account = {},
      wallets = state.wallets ?? [],
      services,
      userOptions = state.userOptions ?? {},
      statuses = {},
      isLoggedIn = true,
      ...user
    } = payload;

    if (!isLoggedIn) {
      // NB this looks VERY dangerous as it overwrites user store completely
      setState(
        {
          ...structuredClone(initialState),
          userInfoLoaded: true
        },
        true
      );

      return;
    }

    const { accountStatus: accStatuses = [], ...restAccount } = account;
    const accountStatus = normalizeAccountStatuses(accStatuses);

    setState({
      ...user,
      ...restAccount,

      accountStatuses: accountStatus,

      ...statuses,
      vipStatus: normalizeVipStatuses(accStatuses, state.vipStatus || []),
      userOptions: {
        ...state.userOptions,
        ...userOptions
      },
      // remove because we set active wallet again after payment systems config loading
      // and this cause a blinking of user user balance
      // activeWallet,
      wallets: wallets.filter(
        ({ currency }) => currency !== BONUS_PAYMENT_SERVICE_CURRENCY
      ),
      role: USER_ROLES.USER,
      isLoggedIn,
      userInfoLoaded: true,
      error: null,
      isDefaultRegisteredUser: getIsDefaultRegisteredUser(account),
      isVipUser: getIsVipUser(accountStatus)
    });
  },
  // endregion Login / Fetch / Logout

  // region Bank Accounts
  GET_BANK_ACCOUNTS: async () => {
    const accounts = await getBankAccounts();

    setState({ bankAccounts: accounts });
  },

  CREATE_BANK_ACCOUNT: async (data) => createBankAccount(data),

  DELETE_BANK_ACCOUNT: async (data) => deleteBankAccount(data),

  UPDATE_BANK_ACCOUNT: async (data) => updateBankAccount(data),
  // endregion Bank Accounts

  // region User Preferences
  UPDATE_NOTIFICATIONS: async (notifications) => {
    await setUserNotifications(notifications);

    setState(
      set(lensPath(['userOptions', 'sourceOfNotifications']), notifications)
    );
  },

  CHANGE_LINE_VIEW: async (value) => {
    setLocalStorageValue(LOCAL_STORAGE_KEYS.LINE_VIEW, value);

    logAction(LOG_ACTIONS.SWITCH_SETTINGS, {
      settings: LOCAL_STORAGE_KEYS.LINE_VIEW,
      value
    });

    userActions.SET_LINE_VIEW(value);
  },

  // reducer
  SET_LINE_VIEW: (lineViewType) =>
    setState(set(lensPath(['settings', 'lineViewType']), lineViewType)),

  ENABLE_FAST_BET: async (value) => {
    const { data = {} } = await quickBetSet(value);
    const { quickbet } = data;

    setState(set(lensPath(['userOptions', 'quickbet']), quickbet === 'true')); // it should be here because backend response not so good
  },
  // endregion User Preferences

  // region Currencies
  SET_FIAT_CURRENCY: async (data) => {
    setState({ isBettingCurrencyLoading: true });

    const { walletType, currency } = data;

    try {
      const result = await setUserFiatWallets(data);

      if (result.status === 'success') {
        userActions.SET_CURRENCY(walletType, currency);
      } else {
        // toast ???
        console.error('Error setting currency:', result.message);
      }
    } finally {
      setState({ isBettingCurrencyLoading: false });
    }
  },

  SET_WALLET_CURRENCY: async (data) => {
    setState({ isWalletCurrencyLoading: true });

    const { walletType, currency } = data;

    try {
      const result = await setUserCryptoWallets(data);

      if (result.status === 'success') {
        userActions.SET_CURRENCY(walletType, currency);
      } else {
        console.error('Error setting currency:', result.message);
      }
    } finally {
      setState({ isWalletCurrencyLoading: false });
    }
  },

  UPDATE_USER_OPTIONS: (data) => {
    const normalizedData = evolve(
      {
        additionalInfoRequested: tryParseJson,
        uploadAdditionalInfoDocTypes: tryParseJson
      },
      data
    );

    setState(over(lensProp('userOptions'), mergeLeft(normalizedData)));
  },

  // reducer
  SET_CURRENCY: (walletType, currency) => {
    setState(
      set(lensPath(['userOptions', CURRENCY_FIELDS[walletType]]), currency)
    );
  },
  // endregion Currencies

  // region Wallets
  UPDATE_WALLET_BALANCE: ({ walletHash, walletCurrency, deposit = 0 }) => {
    const { wallets, activeWallet, feWallets } = getState();
    const { bonusBalance } = activeWallet;
    const walletIdxForUpdate = wallets.findIndex(
      ({ walletHash: wHash }) => wHash === walletHash
    );
    const newWallets = [...wallets];
    let newActiveWallet = activeWallet;

    if (walletIdxForUpdate !== -1) {
      newWallets[walletIdxForUpdate] = {
        ...newWallets[walletIdxForUpdate],
        baseBalance: deposit,
        deposit:
          bonusBalance !== null
            ? Number(deposit) + Number(bonusBalance)
            : deposit,
        bonusBalance
      };
    }

    if (activeWallet.walletHash === walletHash) {
      newActiveWallet = {
        ...newActiveWallet,
        baseBalance: deposit,
        deposit:
          bonusBalance !== null
            ? Number(deposit) + Number(bonusBalance)
            : deposit,
        bonusBalance
      };
    }

    const activeFeWalletIndex = feWallets?.findIndex(
      (wallet) =>
        wallet.accountName === CRYPTO_WALLET_TYPE.REAL &&
        wallet.currency === walletCurrency
    );

    if (feWallets && activeFeWalletIndex !== -1) {
      feWallets[activeFeWalletIndex] = {
        ...feWallets[activeFeWalletIndex],
        balance: deposit
      };
    }

    setState({
      wallets: newWallets,
      activeWallet: newActiveWallet,
      feWallets
    });
  },

  CONFIGURE_WALLETS: () => {
    setState((state) => configureWallets(state.wallets));
  },

  SET_BONUS_WALLET: ({ deposit, walletCurrency }) => {
    const { activeWallet, feWallets = [] } = getState();

    const newFeWallets = [...feWallets];

    const activePrewagerBonusIndex = feWallets.findIndex(
      (wallet) =>
        wallet.accountName === CRYPTO_WALLET_TYPE.PRE_WAGER_BONUS &&
        wallet.currency === walletCurrency
    );

    if (activePrewagerBonusIndex === -1) {
      newFeWallets.push({
        accountName: CRYPTO_WALLET_TYPE.PRE_WAGER_BONUS,
        currency: walletCurrency,
        balance: deposit
      });
    }

    if (activePrewagerBonusIndex !== -1) {
      newFeWallets[activePrewagerBonusIndex] = {
        ...feWallets[activePrewagerBonusIndex],
        balance: deposit
      };
    }

    setState({
      activeWallet: {
        ...activeWallet,
        deposit:
          deposit !== null
            ? Number(activeWallet.baseBalance || 0) + Number(deposit)
            : Number(activeWallet.baseBalance || 0),
        bonusBalance: deposit
      },
      feWallets: newFeWallets
    });
  },

  // endregion Wallets

  // region Other
  CHECK_IS_VIDEO_AVAILABLE: async (userId) => {
    const { permitted } = await checkIsVideoAvailable(userId);

    return permitted;
  },

  UPDATE_POLICY: async (userId) => {
    const res = await acceptNewPolicy(userId);

    if (res.status === 'ok') {
      setState(set(lensPath(['accountStatuses', 'policyBlock']), false));
    }
  },

  UPLOAD_DOCUMENTS: uploadDocuments,

  CHANGE_USER: (data) => changeUser(data),

  // todo move spread to type definition and replace with single argument
  // reducer
  SET_ACCOUNT_DATA: ({ phoneNumber, city, adress, zip, subscription }) => {
    setState({ phoneNumber, city, adress, zip, subscription });
  },

  SHOW_QUICK_DEPOSIT: (isShowQuickDeposit) => {
    setState({ isShowQuickDeposit });
  },

  SET_ACCOUNT_STATUSES: (accountStatus) => {
    setState(
      over(
        lensProp('accountStatuses'),
        mergeLeft(normalizeAccountStatuses(accountStatus))
      )
    );
  },

  GET_LIMITS: async (data) => {
    const result = await getLimits(data);

    if (result.errorCode) {
      return;
    }

    setState(over(lensProp('limits'), mergeLeft(result.data)));
  },

  INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS: () => {
    setState(over(lensProp('countOfSuccessfulDeposits'), inc));
  },

  DECREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS: () => {
    setState(over(lensProp('countOfSuccessfulDeposits'), dec));
  },

  SET_USER_B_TAG: (bTag) => {
    setState(set(lensPath(['settings', 'bTag']), parseBTagParam(bTag)));
  },

  SET_DOCUMENTS: (documents) => {
    setState({ documents });
  },

  SET_IS_PASSWORD_DEFINED: (isPasswordDefined) => {
    setState({ isPasswordDefined });
  }

  // endregion Other
});

export const userActions = makeActions(actionsCreator, useUserStore);
