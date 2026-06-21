import personalOffice from '../pages/personal-office.json';
import personalOfficeBalance from '../pages/personal-office-balance.json';
import personalOfficeCreateWallet from '../pages/personal-office-balance-create-wallet.json';
import personalOfficeDeposit from '../pages/personal-office-balance-deposit.json';
import personalOfficeDocuments from '../pages/personal-office-balance-documents.json';
import personalOfficeDocumentsSuccess from '../pages/personal-office-balance-documents-success.json';
import personalOfficeWallets from '../pages/personal-office-balance-wallets.json';
import personalOfficeWithdraw from '../pages/personal-office-balance-withdraw.json';
import personalOfficeBets from '../pages/personal-office-bets.json';
import personalOfficeBetsCasino from '../pages/personal-office-bets-casino.json';
import personalOfficeBetsDetails from '../pages/personal-office-bets-details.json';
import personalOfficeBetsSport from '../pages/personal-office-bets-sport.json';
import personalOfficeCasinoHistoryDetails from '../pages/personal-office-casino-details.json';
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
import personalOfficeWithdravalHistory from '../pages/personal-office-withdraval-history.json';

export default {
  '/personal-office': personalOffice,
  '/personal-office/messages': personalOfficeMessages,
  '/personal-office/balance/deposit': personalOfficeDeposit,
  '/personal-office/balance/withdraw': personalOfficeWithdraw,
  '/personal-office/balance/create-wallet': personalOfficeCreateWallet,
  '/personal-office/balance/wallets': personalOfficeWallets,
  '/personal-office/balance': personalOfficeBalance,
  '/personal-office/bets': personalOfficeBets,
  '/personal-office/messages/inbox': personalOfficeMessagesInbox,
  '/personal-office/messages/sent': personalOfficeMessagesSent,
  '/personal-office/messages/newMessage': personalOfficeMessagesNew,
  '/personal-office/messages/view': personalOfficeMessagesPreview,
  '/personal-office/profile': personalOfficeProfile,
  '/personal-office/profile/data': personalOfficeProfileData,
  '/personal-office/profile/documents': personalOfficeProfileDocuments,
  '/personal-office/profile/changepass': personalOfficeProfileChangepass,
  '/personal-office/profile/notifications': personalOfficeProfileNotifications,
  '/personal-office/bets/sport': personalOfficeBetsSport,
  '/personal-office/bets/details/:id': personalOfficeBetsDetails,
  '/personal-office/bets/casino': personalOfficeBetsCasino,
  '/personal-office/bets/casino/details/:date/:categoryId/:gameId':
    personalOfficeCasinoHistoryDetails,
  '/personal-office/balance/deposit/result': depositResult,
  '/personal-office/balance/deposits-history': personalOfficeDepositHistory,
  '/personal-office/balance/withdrawals-history':
    personalOfficeWithdravalHistory,
  '/personal-office/balance/documents': personalOfficeDocuments,
  '/personal-office/balance/documents/success': personalOfficeDocumentsSuccess
};
