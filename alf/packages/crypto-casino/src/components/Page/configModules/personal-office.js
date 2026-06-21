import kycaidVerification from '../pages/kycaid-verification.json';
import personalOffice from '../pages/personal-office.json';
// import personalOfficeBalance from '../pages/personal-office-balance.json';
import personalOfficeSingleWalletDeposit from '../pages/personal-office-balance-sw-deposit.json';
import personalOfficeDepositForTestBonuses from '../pages/personal-office-balance-sw-deposit-for-test-bonuses.json';
import personalOfficeSingleWalletWithdraw from '../pages/personal-office-balance-sw-withdraw.json';
import personalOfficeBets from '../pages/personal-office-bets.json';
import personalOfficeBetsCasino from '../pages/personal-office-bets-casino.json';
import personalOfficeBetsDetails from '../pages/personal-office-bets-details.json';
import personalOfficeBetsSport from '../pages/personal-office-bets-sport.json';
import personalOfficeBonuses from '../pages/personal-office-bonuses.json';
import personalOfficeBonusesAll from '../pages/personal-office-bonuses-all.json';
import personalOfficeBonusesAllHistory from '../pages/personal-office-bonuses-all-history.json';
import personalOfficeBsDetails from '../pages/personal-office-bonuses-bs-details.json';
import personalOfficeCasinoDetails from '../pages/personal-office-bonuses-casino-details.json';
import personalOfficeBonusesRealmoneyDetails from '../pages/personal-office-bonuses-realmoney-details.json';
import personalOfficeRiskFree from '../pages/personal-office-bonuses-riskfree.json';
import personalOfficeRiskFreeDetails from '../pages/personal-office-bonuses-riskfree-details.json';
import personalOfficeRiskFreeHistory from '../pages/personal-office-bonuses-riskfree-history.json';
import personalOfficeCasinoHistoryDetails from '../pages/personal-office-casino-details.json';
// import withdrawalsHistory from '../pages/personal-office-withdraval-history.json';
import personalOfficeDeposit from '../pages/personal-office-deposit.json';
import personalOfficeDepositBuy from '../pages/personal-office-deposit-buy.json';
import personalOfficeDepositFiat from '../pages/personal-office-deposit-fiat.json';
import depositResult from '../pages/personal-office-deposit-result.json';
// import depositsHistory from '../pages/personal-office-deposits-history.json';
import personalOfficeMessages from '../pages/personal-office-messages.json';
import personalOfficeMessagesPreview from '../pages/personal-office-messages-preview.json';
import personalOfficePrewagerWithdrawConfirmation from '../pages/personal-office-prewager-withdraw-confirmation.json';
import personalOfficeProfile from '../pages/personal-office-profile.json';
import personalOfficeProfileAccountVerification from '../pages/personal-office-profile-account-verification.json';
import personalOfficeChangePhoneNumber from '../pages/personal-office-profile-change-phone-number.json';
import personalOfficeProfileChangepass from '../pages/personal-office-profile-changepass.json';
import personalOfficeProfileData from '../pages/personal-office-profile-data.json';
import personalOfficeDocumentsFailure from '../pages/personal-office-profile-documents-failure.json';
import personalOfficeDocumentsSuccess from '../pages/personal-office-profile-documents-success.json';
import personalOfficeProfileNotifications from '../pages/personal-office-profile-notifications.json';
import personalOfficeResponsibleGambling from '../pages/personal-office-responsible-gambling.json';
import personalOfficeResponsibleGamblingLimits from '../pages/personal-office-responsible-gambling-limits.json';
import personalOfficeResponsibleGamblingLimitsBet from '../pages/personal-office-responsible-gambling-limits-bet.json';
import personalOfficeResponsibleGamblingLimitsDeposit from '../pages/personal-office-responsible-gambling-limits-deposit.json';
import personalOfficeResponsibleGamblingLimitsLoss from '../pages/personal-office-responsible-gambling-limits-loss.json';
import personalOfficeResponsibleGamblingRealityCheck from '../pages/personal-office-responsible-gambling-reality-check.json';
import personalOfficeResponsibleGamblingSelfExclusion from '../pages/personal-office-responsible-gambling-selfexclusion.json';
import personalOfficeTransactionsHistory from '../pages/personal-office-transactions-history.json';
import personalOfficeWithdraw from '../pages/personal-office-withdraw.json';
import personalOfficeWithdrawFiat from '../pages/personal-office-withdraw-fiat.json';
import withdrawResult from '../pages/personal-office-withdraw-result.json';
import personalOfficeWithdrawSell from '../pages/personal-office-withdraw-sell.json';

export default {
  '/personal-office': personalOffice,
  '/personal-office/deposit': personalOfficeDeposit,
  '/personal-office/deposit/crypto': personalOfficeSingleWalletDeposit,
  '/personal-office/deposit/buy': personalOfficeDepositBuy,
  '/personal-office/deposit/fiat': personalOfficeDepositFiat,
  '/personal-office/withdraw/sell': personalOfficeWithdrawSell,
  '/personal-office/withdraw/fiat': personalOfficeWithdrawFiat,
  '/personal-office/withdraw': personalOfficeWithdraw,
  '/personal-office/withdraw/crypto': personalOfficeSingleWalletWithdraw,
  '/personal-office/bets': personalOfficeBets,
  '/personal-office/balance/sw-deposit': personalOfficeDepositForTestBonuses,
  // '/personal-office/balance/withdraw': personalOfficeWithdraw,
  // '/personal-office/balance/create-wallet': personalOfficeCreateWallet,
  // '/personal-office/balance/wallets': personalOfficeWallets,
  '/personal-office/balance/deposit/result': depositResult,
  '/personal-office/balance/withdraw/result': withdrawResult,
  // '/personal-office/bonuses/promocode': personalOfficeBonusesPromoCode,
  '/personal-office/bonuses': personalOfficeBonuses,
  // '/personal-office/bonuses/realmoney': personalOfficeBonusesRealmoney,
  '/personal-office/bonuses/realmoney/details/:bonusId':
    personalOfficeBonusesRealmoneyDetails,
  '/personal-office/bonuses/bs/details/:bonusId': personalOfficeBsDetails,
  '/personal-office/bonuses/riskfree/details/:bonusId':
    personalOfficeRiskFreeDetails,
  // '/personal-office/bonuses/realmoney/history': personalOfficeBonusesRealmoneyHistory,
  // '/personal-office/bonuses/casino': personalOfficeCasino,
  '/personal-office/bonuses/casino/details/:bonusId':
    personalOfficeCasinoDetails,
  // '/personal-office/bonuses/casino/history': personalOfficeCasinoHistory,
  // '/personal-office/bonuses/jackpot': personalOfficeBonusesJackpot,
  '/personal-office/bonuses/all': personalOfficeBonusesAll,
  '/personal-office/bonuses/all/history': personalOfficeBonusesAllHistory,
  '/personal-office/bets/casino': personalOfficeBetsCasino,
  '/personal-office/bets/sport': personalOfficeBetsSport,
  '/personal-office/bets/details/:id': personalOfficeBetsDetails,
  '/personal-office/bets/casino/details/:date/:categoryId/:gameId':
    personalOfficeCasinoHistoryDetails,
  '/personal-office/transactions-history': personalOfficeTransactionsHistory,
  '/personal-office/messages': personalOfficeMessages,
  // '/personal-office/messages/inbox': personalOfficeMessagesInbox,
  // '/personal-office/messages/sent': personalOfficeMessagesSent,
  // '/personal-office/messages/newMessage': personalOfficeMessagesNew,
  '/personal-office/messages/view/:id': personalOfficeMessagesPreview,
  '/personal-office/profile': personalOfficeProfile,
  '/personal-office/profile/data': personalOfficeProfileData,
  '/personal-office/profile/account-verification':
    personalOfficeProfileAccountVerification,
  '/personal-office/profile/change-phone': personalOfficeChangePhoneNumber,
  '/personal-office/profile/documents/success': personalOfficeDocumentsSuccess,
  '/personal-office/profile/documents/failure': personalOfficeDocumentsFailure,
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
  '/personal-office/bonuses/betinsurance': personalOfficeRiskFree,
  '/personal-office/bonuses/betinsurance/details/:bonusId':
    personalOfficeRiskFreeDetails,
  '/personal-office/bonuses/betinsurance/history':
    personalOfficeRiskFreeHistory,
  '/personal-office/kycaid-verification': kycaidVerification
};
