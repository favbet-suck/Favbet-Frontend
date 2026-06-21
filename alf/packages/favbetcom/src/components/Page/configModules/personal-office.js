import personalOffice from '../pages/personal-office.json';
import personalOfficeBalance from '../pages/personal-office-balance.json';
import personalOfficeBalanceBonusesHistory from '../pages/personal-office-balance-bonuses-history.json';
import personalOfficeDeposit from '../pages/personal-office-balance-deposit.json';
import personalOfficeDocuments from '../pages/personal-office-balance-documents.json';
import personalOfficeDocumentsSuccess from '../pages/personal-office-balance-documents-success.json';
import personalOfficeSingleWalletDeposit from '../pages/personal-office-balance-sw-deposit.json';
import personalOfficeSingleWalletWithdraw from '../pages/personal-office-balance-sw-withdraw.json';
import personalOfficeBets from '../pages/personal-office-bets.json';
import personalOfficeBetsCasino from '../pages/personal-office-bets-casino.json';
import personalOfficeBetsDetails from '../pages/personal-office-bets-details.json';
import personalOfficeBetsOther from '../pages/personal-office-bets-other.json';
import personalOfficeBetsSport from '../pages/personal-office-bets-sport.json';
import personalOfficeBetsVirtualSport from '../pages/personal-office-bets-virtual-sport.json';
import personalOfficeBonuses from '../pages/personal-office-bonuses.json';
import personalOfficeBsDetails from '../pages/personal-office-bonuses-bs-details.json';
import personalOfficeCasino from '../pages/personal-office-bonuses-casino.json';
import personalOfficeCasinoDetails from '../pages/personal-office-bonuses-casino-details.json';
import personalOfficeCasinoHistory from '../pages/personal-office-bonuses-casino-history.json';
import personalOfficeBonusesHistory from '../pages/personal-office-bonuses-history.json';
import personalOfficeBonusesJackpot from '../pages/personal-office-bonuses-jackpot.json';
import personalOfficeBonusesList from '../pages/personal-office-bonuses-list.json';
import personalOfficeBonusesPromoCode from '../pages/personal-office-bonuses-promocode.json';
import personalOfficeBonusesRealmoney from '../pages/personal-office-bonuses-realmoney.json';
import personalOfficeBonusesRealmoneyDetails from '../pages/personal-office-bonuses-realmoney-details.json';
import personalOfficeBonusesRealmoneyHistory from '../pages/personal-office-bonuses-realmoney-history.json';
import personalOfficeRiskFree from '../pages/personal-office-bonuses-riskfree.json';
import personalOfficeRiskFreeDetails from '../pages/personal-office-bonuses-riskfree-details.json';
import personalOfficeRiskFreeHistory from '../pages/personal-office-bonuses-riskfree-history.json';
import personalOfficeCasinoHistoryDetails from '../pages/personal-office-casino-details.json';
import depositResult from '../pages/personal-office-deposit-result.json';
import depositsHistory from '../pages/personal-office-deposits-history.json';
import personalOfficeMessages from '../pages/personal-office-messages.json';
import personalOfficeMessagesPreview from '../pages/personal-office-messages-preview.json';
import personalOfficePrewagerWithdrawConfirmation from '../pages/personal-office-prewager-withdraw-confirmation.json';
import personalOfficeProfile from '../pages/personal-office-profile.json';
import personalOfficeChangePhoneNumber from '../pages/personal-office-profile-change-phone-number.json';
import personalOfficeProfileChangepass from '../pages/personal-office-profile-changepass.json';
import personalOfficeProfileData from '../pages/personal-office-profile-data.json';
import personalOfficeProfileDocuments from '../pages/personal-office-profile-documents.json';
import personalOfficeProfileDocsVerificationFailure from '../pages/personal-office-profile-documents-failure.json';
import personalOfficeProfileDocsVerificationSuccess from '../pages/personal-office-profile-documents-success.json';
import personalOfficeProfileNotifications from '../pages/personal-office-profile-notifications.json';
import personalOfficeResponsibleGambling from '../pages/personal-office-responsible-gambling.json';
import personalOfficeResponsibleGamblingLimits from '../pages/personal-office-responsible-gambling-limits.json';
import personalOfficeResponsibleGamblingLimitsBet from '../pages/personal-office-responsible-gambling-limits-bet.json';
import personalOfficeResponsibleGamblingLimitsDeposit from '../pages/personal-office-responsible-gambling-limits-deposit.json';
import personalOfficeResponsibleGamblingLimitsLoss from '../pages/personal-office-responsible-gambling-limits-loss.json';
import personalOfficeResponsibleGamblingRealityCheck from '../pages/personal-office-responsible-gambling-reality-check.json';
import personalOfficeResponsibleGamblingSelfExclusion from '../pages/personal-office-responsible-gambling-selfexclusion.json';
import personalOfficeSettings from '../pages/personal-office-settings.json';
import withdrawalsHistory from '../pages/personal-office-withdraval-history.json';

export default {
  '/personal-office': personalOffice,
  '/personal-office/balance': personalOfficeBalance,
  '/personal-office/bets': personalOfficeBets,
  '/personal-office/balance/deposit': personalOfficeDeposit,
  '/personal-office/balance/documents': personalOfficeDocuments,
  '/personal-office/balance/documents/success': personalOfficeDocumentsSuccess,
  '/personal-office/balance/deposit/result': depositResult,
  '/personal-office/balance/sw-deposit': personalOfficeSingleWalletDeposit,
  '/personal-office/balance/sw-withdraw': personalOfficeSingleWalletWithdraw,
  '/personal-office/balance/history-bonuses':
    personalOfficeBalanceBonusesHistory,
  '/personal-office/bonuses': personalOfficeBonuses,
  '/personal-office/bonuses/realmoney': personalOfficeBonusesRealmoney,
  '/personal-office/bonuses/realmoney/details/:bonusId':
    personalOfficeBonusesRealmoneyDetails,
  '/personal-office/bonuses/realmoney/history':
    personalOfficeBonusesRealmoneyHistory,
  '/personal-office/bonuses/promocode': personalOfficeBonusesPromoCode,
  '/personal-office/bonuses/jackpot': personalOfficeBonusesJackpot,
  '/personal-office/bonuses/list': personalOfficeBonusesList,
  '/personal-office/bonuses/history': personalOfficeBonusesHistory,
  '/personal-office/bonuses/casino': personalOfficeCasino,
  '/personal-office/bonuses/casino/details/:bonusId':
    personalOfficeCasinoDetails,
  '/personal-office/bonuses/casino/history': personalOfficeCasinoHistory,
  '/personal-office/bonuses/riskfree': personalOfficeRiskFree,
  '/personal-office/bonuses/riskfree/details/:bonusId':
    personalOfficeRiskFreeDetails,
  '/personal-office/bonuses/bs/details/:bonusId': personalOfficeBsDetails,
  '/personal-office/bonuses/riskfree/history': personalOfficeRiskFreeHistory,
  '/personal-office/bets/virtual-sport': personalOfficeBetsVirtualSport,
  '/personal-office/bets/casino': personalOfficeBetsCasino,
  '/personal-office/bets/sport': personalOfficeBetsSport,
  '/personal-office/bets/details/:id': personalOfficeBetsDetails,
  '/personal-office/bets/casino/details/:date/:categoryId/:gameId':
    personalOfficeCasinoHistoryDetails,
  '/personal-office/bets/other': personalOfficeBetsOther,
  '/personal-office/balance/withdrawals-history': withdrawalsHistory,
  '/personal-office/balance/deposits-history': depositsHistory,
  '/personal-office/messages': personalOfficeMessages,
  // '/personal-office/messages/inbox': personalOfficeMessagesInbox,
  // '/personal-office/messages/sent': personalOfficeMessagesSent,
  // '/personal-office/messages/newMessage': personalOfficeMessagesNew,
  '/personal-office/messages/view': personalOfficeMessagesPreview,
  '/personal-office/profile': personalOfficeProfile,
  '/personal-office/profile/data': personalOfficeProfileData,
  '/personal-office/profile/change-phone': personalOfficeChangePhoneNumber,
  '/personal-office/profile/documents': personalOfficeProfileDocuments,
  '/personal-office/profile/documents/verification/success':
    personalOfficeProfileDocsVerificationSuccess,
  '/personal-office/profile/documents/verification/failure':
    personalOfficeProfileDocsVerificationFailure,
  '/personal-office/profile/changepass': personalOfficeProfileChangepass,
  '/personal-office/profile/notifications': personalOfficeProfileNotifications,
  '/personal-office/responsible-gambling': personalOfficeResponsibleGambling,
  '/personal-office/responsible-gambling/self-exclusion':
    personalOfficeResponsibleGamblingSelfExclusion,
  '/personal-office/responsible-gambling/limits':
    personalOfficeResponsibleGamblingLimits,
  '/personal-office/responsible-gambling/limits/deposit':
    personalOfficeResponsibleGamblingLimitsDeposit,
  '/personal-office/responsible-gambling/limits/loss':
    personalOfficeResponsibleGamblingLimitsLoss,
  '/personal-office/responsible-gambling/limits/bets':
    personalOfficeResponsibleGamblingLimitsBet,
  '/personal-office/responsible-gambling/reality-check':
    personalOfficeResponsibleGamblingRealityCheck,
  '/personal-office/balance/withdraw/confirm':
    personalOfficePrewagerWithdrawConfirmation,
  '/personal-office/settings': personalOfficeSettings
};
