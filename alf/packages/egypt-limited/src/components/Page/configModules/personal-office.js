import personalOffice from '../pages/personal-office.json';
import personalOfficeBalanceHistory from '../pages/personal-office-balance-history.json';
import personalOfficeSingleWalletDeposit from '../pages/personal-office-balance-sw-deposit.json';
import personalOfficeProfileChangepass from '../pages/personal-office-profile-changepass.json';
import personalOfficeProfileData from '../pages/personal-office-profile-data.json';

export default {
  '/personal-office': personalOffice,
  '/personal-office/balance/sw-deposit': personalOfficeSingleWalletDeposit,
  '/personal-office/balance/history': personalOfficeBalanceHistory,
  '/personal-office/profile/data': personalOfficeProfileData,
  '/personal-office/profile/changepass': personalOfficeProfileChangepass
};
