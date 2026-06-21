import personalOffice from '../pages/personal-office.json';
import personalOfficeBalance from '../pages/personal-office-balance.json';
import personalOfficeDocuments from '../pages/personal-office-balance-documents.json';
import personalOfficeDocumentsSuccess from '../pages/personal-office-balance-documents-success.json';
import personalOfficeSingleWalletDeposit from '../pages/personal-office-balance-sw-deposit.json';
import personalOfficeSingleWalletWithdraw from '../pages/personal-office-balance-sw-withdraw.json';
import personalOfficeBets from '../pages/personal-office-bets.json';
import personalOfficeBetsCasino from '../pages/personal-office-bets-casino.json';
import personalOfficeBetsDetails from '../pages/personal-office-bets-details.json';
import personalOfficeBetsSport from '../pages/personal-office-bets-sport.json';
import depositResult from '../pages/personal-office-deposit-result.json';
import personalOfficeDepositHistory from '../pages/personal-office-deposits-history.json';
import personalOfficeMessages from '../pages/personal-office-messages.json';
import personalOfficeMessagesInbox from '../pages/personal-office-messages-inbox.json';
import personalOfficeMessagesNew from '../pages/personal-office-messages-new.json';
import personalOfficeMessagesPreview from '../pages/personal-office-messages-preview.json';
import personalOfficeMessagesSent from '../pages/personal-office-messages-sent.json';
import personalOfficeProfile from '../pages/personal-office-profile.json';
import personalOfficeProfileChangepass from '../pages/personal-office-profile-changepass.json';
import personalOfficeProfileData from '../pages/personal-office-profile-data.json';
import personalOfficeProfileDocuments from '../pages/personal-office-profile-documents.json';
import personalOfficeProfileNotifications from '../pages/personal-office-profile-notifications.json';
import personalOfficeWithdrawalHistory from '../pages/personal-office-withdrawal-history.json';

export default {
  '/personal-office': personalOffice,
  '/personal-office/balance/sw-deposit': personalOfficeSingleWalletDeposit,
  '/personal-office/balance/sw-withdraw': personalOfficeSingleWalletWithdraw,
  '/personal-office/balance': personalOfficeBalance,
  '/personal-office/bets': personalOfficeBets,
  // '/personal-office/balance/deposit': personalOfficeDeposit,
  // '/personal-office/balance/withdraw': personalOfficeWithdraw,
  // '/personal-office/balance/create-wallet': personalOfficeCreateWallet,
  '/personal-office/balance/documents': personalOfficeDocuments,
  '/personal-office/balance/documents/success': personalOfficeDocumentsSuccess,
  // '/personal-office/balance/wallets': personalOfficeWallets,
  '/personal-office/messages': personalOfficeMessages,
  '/personal-office/messages/inbox': personalOfficeMessagesInbox,
  '/personal-office/messages/sent': personalOfficeMessagesSent,
  '/personal-office/messages/newMessage': personalOfficeMessagesNew,
  '/personal-office/messages/view': personalOfficeMessagesPreview,
  '/personal-office/profile': personalOfficeProfile,
  '/personal-office/bets/casino': personalOfficeBetsCasino,
  '/personal-office/bets/sport': personalOfficeBetsSport,
  '/personal-office/bets/details/:id': personalOfficeBetsDetails,
  '/personal-office/profile/data': personalOfficeProfileData,
  '/personal-office/profile/documents': personalOfficeProfileDocuments,
  '/personal-office/profile/changepass': personalOfficeProfileChangepass,
  '/personal-office/profile/notifications': personalOfficeProfileNotifications,
  '/personal-office/balance/deposit/result': depositResult,
  '/personal-office/balance/history-deposits': personalOfficeDepositHistory,
  '/personal-office/balance/history-withdrawals':
    personalOfficeWithdrawalHistory
};
