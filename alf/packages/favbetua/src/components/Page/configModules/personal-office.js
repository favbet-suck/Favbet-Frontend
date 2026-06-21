import kycaidVerification from '../pages/kycaid-verification.json';
import personalOffice from '../pages/personal-office.json';
import personalOfficeBalance from '../pages/personal-office-balance.json';
import personalOfficeBalanceBonusesHistory from '../pages/personal-office-balance-bonuses-history.json';
import personalOfficeBalanceDeposit from '../pages/personal-office-balance-deposit.json';
import personalOfficeBalanceDepositsHistory from '../pages/personal-office-balance-deposits-history.json';
import personalOfficeBalanceMoneybox from '../pages/personal-office-balance-moneybox.json';
import personalOfficeBalanceWithdraw from '../pages/personal-office-balance-withdraw.json';
import personalOfficeBalanceWithdrawalsHistory from '../pages/personal-office-balance-withdrawal-history.json';
import personalOfficeBets from '../pages/personal-office-bets.json';
import personalOfficeBetsCasino from '../pages/personal-office-bets-casino.json';
import personalOfficeBetsDetails from '../pages/personal-office-bets-details.json';
import personalOfficeBetsOther from '../pages/personal-office-bets-other.json';
import personalOfficeBetsSport from '../pages/personal-office-bets-sport.json';
import personalOfficeBonuses from '../pages/personal-office-bonuses.json';
import personalOfficeBonusesBsDetails from '../pages/personal-office-bonuses-bs-details.json';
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
import personalOfficeMessages from '../pages/personal-office-messages.json';
import personalOfficeMessagesPreview from '../pages/personal-office-messages-preview.json';
import personalOfficePrewagerWithdrawConfirmation from '../pages/personal-office-prewager-withdraw-confirmation.json';
import personalOfficeProfile from '../pages/personal-office-profile.json';
import personalOfficeChangePhoneNumber from '../pages/personal-office-profile-change-phone-number.json';
import personalOfficeProfileChangepass from '../pages/personal-office-profile-changepass.json';
import personalOfficeProfileData from '../pages/personal-office-profile-data.json';
import personalOfficeProfileDiiaVerification from '../pages/personal-office-profile-diia-verification.json';
import personalOfficeDocumentsFailure from '../pages/personal-office-profile-documents-failure.json';
import personalOfficeDocumentsSuccess from '../pages/personal-office-profile-documents-success.json';
import personalOfficeProfileNotifications from '../pages/personal-office-profile-notifications.json';
import personalOfficeProfileUpdateEmail from '../pages/personal-office-profile-update-email.json';
import personalOfficeResponsibleGambling from '../pages/personal-office-responsible-gambling.json';
import personalOfficeResponsibleGamblingGamingActivity from '../pages/personal-office-responsible-gambling-gaming-activity.json';
import personalOfficeResponsibleGamblingLimits from '../pages/personal-office-responsible-gambling-limits.json';
import personalOfficeResponsibleGamblingLimitsBet from '../pages/personal-office-responsible-gambling-limits-bet.json';
import personalOfficeResponsibleGamblingLimitsLoss from '../pages/personal-office-responsible-gambling-limits-loss.json';
import personalOfficeResponsibleGamblingRealityCheck from '../pages/personal-office-responsible-gambling-reality-check.json';
import personalOfficeResponsibleGamblingSelfExclusion from '../pages/personal-office-responsible-gambling-selfexclusion.json';
import personalOfficeSettings from '../pages/personal-office-settings.json';

export default {
  '/personal-office': personalOffice,
  '/personal-office/balance/deposit': personalOfficeBalanceDeposit,
  '/personal-office/balance/withdraw': personalOfficeBalanceWithdraw,
  '/personal-office/balance/safebox': personalOfficeBalanceMoneybox,
  '/personal-office/balance/history-withdrawals':
    personalOfficeBalanceWithdrawalsHistory,
  '/personal-office/balance/history-deposits':
    personalOfficeBalanceDepositsHistory,
  '/personal-office/balance/history-bonuses':
    personalOfficeBalanceBonusesHistory,
  '/personal-office/balance': personalOfficeBalance,
  '/personal-office/bets': personalOfficeBets,
  '/personal-office/bonuses/promocode': personalOfficeBonusesPromoCode,
  '/personal-office/balance/deposit/result': depositResult,
  '/personal-office/bonuses': personalOfficeBonuses,
  '/personal-office/bonuses/list': personalOfficeBonusesList,
  '/personal-office/bonuses/history': personalOfficeBonusesHistory,
  '/personal-office/bonuses/realmoney': personalOfficeBonusesRealmoney,
  '/personal-office/bonuses/realmoney/details/:bonusId':
    personalOfficeBonusesRealmoneyDetails,
  '/personal-office/bonuses/bs/details/:bonusId':
    personalOfficeBonusesBsDetails,
  '/personal-office/bonuses/realmoney/history':
    personalOfficeBonusesRealmoneyHistory,
  '/personal-office/bonuses/casino': personalOfficeCasino,
  '/personal-office/bonuses/casino/details/:bonusId':
    personalOfficeCasinoDetails,
  '/personal-office/bonuses/casino/history': personalOfficeCasinoHistory,
  '/personal-office/bonuses/jackpot': personalOfficeBonusesJackpot,
  '/personal-office/bonuses/betinsurance': personalOfficeRiskFree,
  '/personal-office/bonuses/betinsurance/details/:bonusId':
    personalOfficeRiskFreeDetails,
  '/personal-office/bonuses/betinsurance/history':
    personalOfficeRiskFreeHistory,
  '/personal-office/bets/casino': personalOfficeBetsCasino,
  '/personal-office/bets/sport': personalOfficeBetsSport,
  '/personal-office/bets/details/:id': personalOfficeBetsDetails,
  '/personal-office/bets/casino/details/:date/:categoryId/:gameId':
    personalOfficeCasinoHistoryDetails,
  '/personal-office/bets/other': personalOfficeBetsOther,
  '/personal-office/messages': personalOfficeMessages,
  // '/personal-office/messages/inbox': personalOfficeMessagesInbox,
  // '/personal-office/messages/sent': personalOfficeMessagesSent,
  // '/personal-office/messages/newMessage': personalOfficeMessagesNew,
  '/personal-office/messages/view': personalOfficeMessagesPreview,
  '/personal-office/profile': personalOfficeProfile,
  '/personal-office/profile/data': personalOfficeProfileData,
  '/personal-office/profile/change-phone': personalOfficeChangePhoneNumber,
  '/personal-office/profile/documents/success': personalOfficeDocumentsSuccess,
  '/personal-office/profile/documents/failure': personalOfficeDocumentsFailure,
  '/personal-office/profile/changepass': personalOfficeProfileChangepass,
  '/personal-office/profile/notifications': personalOfficeProfileNotifications,
  '/personal-office/profile/update-email': personalOfficeProfileUpdateEmail,
  '/personal-office/responsible-gambling': personalOfficeResponsibleGambling,
  '/personal-office/responsible-gambling/self-exclusion':
    personalOfficeResponsibleGamblingSelfExclusion,
  '/personal-office/responsible-gambling/limits':
    personalOfficeResponsibleGamblingLimits,
  '/personal-office/responsible-gambling/limits/loss':
    personalOfficeResponsibleGamblingLimitsLoss,
  '/personal-office/responsible-gambling/limits/bets':
    personalOfficeResponsibleGamblingLimitsBet,
  '/personal-office/responsible-gambling/reality-check':
    personalOfficeResponsibleGamblingRealityCheck,
  '/personal-office/balance/withdraw/confirm':
    personalOfficePrewagerWithdrawConfirmation,
  '/personal-office/responsible-gambling/gaming-activity':
    personalOfficeResponsibleGamblingGamingActivity,
  '/personal-office/settings': personalOfficeSettings,
  '/personal-office/profile/diia-verification':
    personalOfficeProfileDiiaVerification,
  '/personal-office/kycaid-verification': kycaidVerification
};
