import { SHORT_REGISTER_USER_DATA } from '../../constants';

export const getIsDefaultRegisteredUser = (account) =>
  account?.dateOfBirth === SHORT_REGISTER_USER_DATA.birthdate &&
  account?.firstName === SHORT_REGISTER_USER_DATA.firstName &&
  account?.lastName === SHORT_REGISTER_USER_DATA.lastName &&
  account?.title === SHORT_REGISTER_USER_DATA.gender;
