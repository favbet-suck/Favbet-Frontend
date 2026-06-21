import { camelizeKeys } from 'humps';
import { postAsUriParameters } from '@namespace/helpers';

export const saveUserSendEmail = ({
  email = '',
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
  receiveNotifications = false,
  promo,
  pin,
  pinType,
  city,
  zip,
  address,
  language
}) => {
  let body = {
    email,
    password,
    country_id: country,
    first_name: firstName,
    last_name: lastName,
    middle_name: '',
    date_of_birth: birthdate,
    title: gender,
    phone_number: `${phone.code}${phone.number}`,
    question: secretQuestion,
    answer: secretQuestionAnswer,
    spam_ok: confirmAge ? 1 : 0,
    agreement_receive_notifications: receiveNotifications ? 1 : 0,
    coupon: promo,
    lang: language,
    fav_bet_club_user: 1
  };
  if (middleName) {
    body = {
      ...body,
      middle_name: middleName
    };
  }
  if (pin) {
    body = {
      ...body,
      pin
    };
  }
  if (pinType) {
    body = {
      ...body,
      pin_type: pinType
    };
  }
  if (city) {
    body = {
      ...body,
      city
    };
  }
  if (zip) {
    body = {
      ...body,
      zip
    };
  }
  if (address) {
    body = {
      ...body,
      adress: address
    };
  }
  return postAsUriParameters('/accounting/api/prepare_reg', body).then(
    camelizeKeys
  );
};
