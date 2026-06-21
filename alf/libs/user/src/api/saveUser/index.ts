import { camelizeKeys } from 'humps';
import { FORM_ERRORS_TYPES } from '@namespace/forms/src/constants';
import {
  ErrorResponse,
  structuringErrors
} from '@namespace/forms/src/utils/structuringErrors';
import { asyncAttempt, postAsJson, validateScheme } from '@namespace/helpers';
import apiRoutes from '../apiRoutes';
import { saveUserResponseShema } from './schemas';
import {
  Body,
  SaveUserData,
  SaveUserParams,
  SaveUserResponse,
  SaveUserResponseError
} from './types';

// [TECH DEBT]: should get read of `Error` and `errorCode`
type AsyncError = Error & { errorCode: string } & SaveUserResponseError;

export const saveUser = async ({
  email,
  password,
  country,
  firstName,
  lastName,
  middleName,
  birthdate,
  gender,
  phone,
  secretQuestion,
  secretQuestionAnswer,
  confirmAge,
  promo,
  pin,
  pinType,
  city,
  zip,
  address,
  language,
  clubUser,
  iban,
  username,
  citizenship,
  documentCountry,
  documentDate,
  documentNumber,
  documentPlace,
  document,
  customInputName = '',
  politicalStatus = false,
  sourceOfTheAssets = '',
  politicalDuty = '',
  politicallyExposed = '',
  currency,
  receiveNotifications = false,
  pepData = {},
  affiliateParams,
  welcomePackId,
  reCaptchaData,
  optionalWalletCurrency,
  optionalBettingCurrency,
  options
}: SaveUserParams) => {
  const body: Body = {
    email,
    password,
    country_id: country,
    first_name: firstName,
    last_name: lastName,
    date_of_birth: birthdate,
    title: gender,
    phone_number: phone?.number,
    question: secretQuestion,
    answer: secretQuestionAnswer,
    spam_ok: confirmAge ? 1 : 0,
    agreement_receive_notifications: receiveNotifications ? '1' : '0',
    politicalStatus: politicalStatus ? '1' : '0',
    coupon: promo,
    lang: language,
    ...(optionalWalletCurrency && {
      option_wallet_currency: optionalWalletCurrency
    }),
    ...(options ? { device_options: options } : {}),
    ...(optionalBettingCurrency && {
      option_betting_currency: optionalBettingCurrency
    }),
    ...(welcomePackId && { welcome_pack_id: Number(welcomePackId) }),
    ...(middleName && { middle_name: middleName }),
    ...(username && { username }),
    ...(pinType && { pin_type: pinType }),
    ...(pin && { pin }),
    ...(iban && { iban }),
    ...(city && { city }),
    ...(currency && { currency }),
    ...(citizenship && { citizenship }),
    ...(zip && { zip }),
    ...(address && { adress: address }),
    ...(document && { document_type_id: document }),
    ...(documentDate && { document_date: documentDate }),
    ...(documentNumber && { document_number: documentNumber }),
    ...(documentPlace && { document_place: documentPlace }),
    ...(documentCountry && { document_country: documentCountry }),
    ...(politicalStatus && {
      politicallyExposed,
      politicalDuty,
      sourceOfTheAssets: customInputName.trim()
        ? customInputName
        : sourceOfTheAssets
    }),
    ...(clubUser && { fav_bet_club_user: 1 }),

    ...pepData,
    ...(affiliateParams && { affiliateParams })
  };

  const [error, response] = await asyncAttempt<
    AsyncError,
    SaveUserResponse,
    Parameters<typeof postAsJson>
  >(postAsJson<SaveUserResponse>, {
    url: apiRoutes.saveUser,
    body,
    headers: {
      'Content-Type': 'application/json',
      ...reCaptchaData?.headers
    }
  });

  validateScheme(saveUserResponseShema, response);

  if (error) {
    if (error.data) {
      const camelizeKeysData = camelizeKeys(error.data);
      throw structuringErrors({ ...camelizeKeysData });
    }
    // eslint-disable-next-line no-throw-literal
    throw [
      {
        key: FORM_ERRORS_TYPES.GLOBAL_ERROR,
        error: 'yes',
        message: error.errorCode
          ? `accountingMessages.${error.errorCode}`
          : 'accountingMessages.undefined'
      }
    ];
  }

  const camelizeKeysData = camelizeKeys<SaveUserData>(response.data);

  if (response.data.user_info) {
    return camelizeKeysData;
  }

  throw structuringErrors(camelizeKeysData as ErrorResponse);
};
