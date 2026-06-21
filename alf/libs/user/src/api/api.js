import { camelizeKeys } from 'humps';
import { isEmpty } from 'lodash-es';
import { structuringErrors } from '@namespace/forms';
import {
  post,
  postAsJson,
  postAsUriParameters,
  standartPost
} from '@namespace/helpers';
import apiRoutes from './apiRoutes';

const makeDataForApi = ({
  accountName,
  bankName,
  bankAccount,
  unpBank,
  personalUserBankAccount,
  bik,
  bankAccountId
}) => ({
  account_name: accountName,
  bank_name: bankName,
  bank_account: bankAccount,
  unp_bank: unpBank,
  personal_user_bank_account: personalUserBankAccount,
  bank_acc_id: bankAccountId,
  bik
});

export const getInboxCounter = (userId) =>
  postAsUriParameters(apiRoutes.getInboxMessages, {
    user_id: userId
  }).then(({ response = {} }) => camelizeKeys(response.new || 0));

export const uploadDocuments = (files = []) => {
  const formData = new FormData();
  files.map((file) => formData.append('upload', file));

  return fetch(apiRoutes.uploadDocuments, {
    method: 'post',
    body: formData,
    headers: {
      'Content-Type': 'application/json'
    },
    mode: 'no-cors',
    credentials: 'include'
  }).then(async (response) => {
    try {
      if (response.ok && response.status === 200) {
        return await response;
      }

      return {
        type: 'error',
        status: response.status
      };
    } catch (error) {
      return error;
    }
  });
};

export const getBankAccounts = () => {
  return postAsUriParameters(apiRoutes.getBankAccounts, {}).then(
    ({ response }) => camelizeKeys(response)
  );
};

export const createBankAccount = (data) => {
  return postAsUriParameters(
    apiRoutes.createBankAccount,
    makeDataForApi(data)
  ).then((response) => {
    const { error } = response;
    if (error !== 'no') {
      const firstValidationError = Object.values(response)[0]?.error_code;
      throw new Error(firstValidationError || 'accounting_error_6');
    }
    return response;
  });
};
export const deleteBankAccount = (accountId) => {
  return postAsUriParameters(apiRoutes.deleteBankAccount, {
    bank_acc_id: accountId
  });
};
export const updateBankAccount = (data) => {
  return postAsUriParameters(apiRoutes.updateBankAccount, makeDataForApi(data));
};

export const updateUser = (userData) =>
  postAsUriParameters(apiRoutes.updateUser, userData, false, true).then(
    (response) => {
      const { error, error_code: errorCode } = response;

      if (error === 'no' && !errorCode?.includes?.('error')) {
        return true;
      }

      throw structuringErrors(camelizeKeys(response));
    }
  );

export const setUserNotifications = (notifications) =>
  postAsUriParameters(apiRoutes.setUserNotifications, {
    source_of_notifications: JSON.stringify(notifications)
  });

export const updatePhone = (phone, userId) =>
  postAsUriParameters(apiRoutes.changeUser, {
    phone,
    user_id: userId
  });

export const changeUser = ({ adress, city, phone, zip, id, ...rest }) =>
  postAsUriParameters(
    apiRoutes.changeUser,
    {
      user_id: id,
      adress,
      city,
      phone,
      zip,
      ...rest
    },
    false,
    true
  );

export const getIbanCards = (data) =>
  postAsUriParameters(apiRoutes.getIbans, data).then(
    ({ response }) => response
  );

export const saveIbanCard = (data) =>
  postAsUriParameters(apiRoutes.addIban, data);

export const saveDocuments = ({
  documentPlaceDate,
  documentExpireDate,
  documentNumber,
  documentPlace,
  documentTypeId,
  citizenship,
  pin
}) => {
  const pinData = pin ? { pin } : {};
  return postAsUriParameters(apiRoutes.saveDocuments, {
    doc_date: documentPlaceDate,
    ...(documentExpireDate && { date_of_expiration: documentExpireDate }),
    doc_number: documentNumber,
    doc_place: documentPlace,
    citizenship,
    document_type_id: documentTypeId,
    ...pinData
  });
};

export const confirmDocuments = ({
  citizenship,
  documentTypeId,
  documentNumber,
  language
}) =>
  postAsUriParameters(apiRoutes.confirmDocuments, {
    citizenship,
    document_type_id: documentTypeId,
    doc_number: documentNumber,
    lang: language
  })
    .then(camelizeKeys)
    .catch((e) => {
      throw new Error(e?.errorCode);
    });

export const checkEmail = (email) =>
  postAsUriParameters(apiRoutes.checkEmail, { email })
    .then(camelizeKeys)
    .then((response) => {
      const { email: responseEmail = {} } = response || {};
      const { error = '', errorCode = '' } = responseEmail;
      return {
        error: error === 'yes' && !isEmpty(response.email),
        errorCode: errorCode || ''
      };
    });

export const checkInn = (inn) =>
  postAsUriParameters(apiRoutes.checkInn, { inn })
    .then(camelizeKeys)
    .then((response) => {
      const { inn: responseInn = {} } = response || {};
      const { error = '', errorCode = '' } = responseInn;
      return {
        error: error === 'yes' && !isEmpty(response.inn),
        errorCode: errorCode.includes('accounting_error')
          ? errorCode.replace('accounting_error_', '')
          : errorCode || ''
      };
    });

export const getVerificationOptions = ({ countryCode }) =>
  post({
    mode: 'cors',
    url: apiRoutes.getDocVerificationOptions,
    body: { country_code: countryCode }
  });

export const getDocVerificationFormUrl = ({
  country,
  documentNumber,
  documentTypeId,
  email,
  language,
  serviceId,
  urlFailure,
  urlSuccess,
  consentAccepted,
  urlType
}) =>
  post({
    mode: 'cors',
    url: apiRoutes.getAccVerificationFormUrl,
    body: {
      country,
      doc_number: documentNumber,
      document_type_id: documentTypeId,
      email,
      lang: language,
      service_id: serviceId,
      url_success: urlSuccess,
      url_failure: urlFailure,
      consent_accepted: consentAccepted,
      url_type: urlType
    }
  });

export const acceptNewPolicy = (userId) =>
  postAsJson(apiRoutes.acceptNewPolicy, {
    user_id: userId
  });

export const quickBetSet = (value) =>
  postAsJson(apiRoutes.quickBetSet, {
    value
  });

export const telegramAuth = ({ token }) =>
  post({
    url: apiRoutes.telegramAuth,
    body: {
      token
    }
  });

export const passwordRecoveryByPhone = (phone) =>
  standartPost(apiRoutes.passwordRecovery, {
    phone_number: phone
  });

export const passwordRecoveryCodeCheck = ({ phone, code }) =>
  standartPost(apiRoutes.passwordRecoveryCodeCheck, {
    phone_number: phone,
    code
  });

export const passwordRecoverySet = ({ code, password }) =>
  standartPost(apiRoutes.passwordRecoverySet, {
    password,
    permission_code: code
  });

export const initBlockedEmailChange = ({ newEmail, password }) =>
  standartPost(apiRoutes.initBlockedEmailChange, {
    new_email: newEmail,
    password
  });

export const confirmBlockedEmailChange = ({ token }) =>
  standartPost(apiRoutes.confirmBlockedEmailChange, {
    token
  });

export const getUser = ({ ssid }) =>
  post({
    url: apiRoutes.getUser,
    body: {
      ssid
    }
  });

export const generateLogin = ({ email }) =>
  post({
    url: apiRoutes.generateLogin,
    body: {
      email
    }
  });

export const authViaSocial = ({
  token,
  type,
  authType,
  welcomePackId,
  country,
  language,
  timezone,
  tokenType,
  options,
  optionalWalletCurrency,
  optionalBettingCurrency
}) =>
  standartPost({
    url: apiRoutes.authViaSocial,
    body: {
      sn: type,
      sn_token: token,
      type: authType,
      welcome_pack_id: welcomePackId,
      ...(country ? { country_id: country } : {}),
      ...(language ? { lang: language } : {}),
      ...(timezone ? { timezone } : {}),
      ...(options ? { device_options: options } : {}),
      ...(tokenType ? { sn_token_type: tokenType } : {}),
      ...(optionalWalletCurrency
        ? { option_wallet_currency: optionalWalletCurrency }
        : {}),
      ...(optionalBettingCurrency
        ? { option_betting_currency: optionalBettingCurrency }
        : {})
    }
  })
    .then((response) => camelizeKeys(response))
    .catch((error) => error);

export const getIsPasswordDefined = () =>
  standartPost(apiRoutes.getIsPasswordDefined, {});
