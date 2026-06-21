import { ENDPOINTS } from '@namespace/endpoints';

const { VALIDATORS } = ENDPOINTS;

export default {
  checkIban: VALIDATORS.IBAN,
  checkPassword: VALIDATORS.PASSWORD,
  checkPhone: VALIDATORS.PHONE,
  checkPhoneAdvanced: VALIDATORS.PHONE_ADVANCED,
  checkFio: VALIDATORS.FULLNAME,
  checkDoc: VALIDATORS.DOCUMENTS,
  checkDate: VALIDATORS.DATE,
  checkPersonalCode: VALIDATORS.POSTAL,
  checkCity: VALIDATORS.CITY,
  checkAddress: VALIDATORS.ADDRESS,
  checkZip: VALIDATORS.ZIP,
  checkEmail: VALIDATORS.EMAIL,
  checkInn: VALIDATORS.INN,
  checkUsername: VALIDATORS.USERNAME
};
