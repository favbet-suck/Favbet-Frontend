import { COMPONENTS_TYPES } from '@namespace/cms';
import { getAsyncImportWithFlag } from '@namespace/layout/src/utils/getAsyncImportWithFlag';
import { LOCAL_COMPONENTS_TYPES } from '../../constants';
import { Footer } from '../Footer';
import HeaderWrapper from '../Header/components/HeaderWrapper';
import Language from '../Header/components/Language';
import LoginButton from '../Header/components/LoginButton';
import Navigation from '../Header/components/Navigation';
import User from '../Header/components/User';
import { Logo } from '../Logo';

const CRYPTO_COMPONENTS_TYPES = {
  SOCIAL_TESTS: 'social-tests',
  KYCAID_VERIFICATION: 'kycaid-verification',
  MAIN_LOBBY_GAMES: 'main-lobby-games',
  MAIN_LOBBY_LOADER: 'main-lobby-loader',
  POPULAR_SPORTS_WIDGET: 'popular-sports-widget',
  REAL_TIME_WINS_WIDGET: 'real-time-wins-widget',
  RECENT_WINS_WIDGET: 'recent-wins-widget',
  DUAL_REDIRECTS_WIDGET: 'dual-redirects-widget'
};

export const pageComponentsMap = {
  [COMPONENTS_TYPES.MOBILE_APP_BANNER]: getAsyncImportWithFlag(
    () => import('../MobileAppBanner')
  ),
  [COMPONENTS_TYPES.PROFILE_DATA]: getAsyncImportWithFlag(
    () => import('../PersonalOffice/ProfileData')
  ),
  [COMPONENTS_TYPES.PROFILE_ACCOUNT_VERIFICATION]: getAsyncImportWithFlag(
    () => import('../PersonalOffice/ProfileAccountVerification')
  ),
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_SUCCESS]:
    getAsyncImportWithFlag(
      () =>
        import(
          '../PersonalOffice/ProfileAccountVerification/components/SuccessUpload'
        )
    ),
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_FAILURE]:
    getAsyncImportWithFlag(
      () =>
        import(
          '../PersonalOffice/ProfileAccountVerification/components/FailureUpload'
        )
    ),
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: getAsyncImportWithFlag(
    () => import('../ChangePassword')
  ),
  [COMPONENTS_TYPES.VERIFICATION_SUCCESS_UPLOAD]: getAsyncImportWithFlag(
    () =>
      import(
        '../PersonalOffice/ProfileAccountVerification/components/SuccessUpload'
      )
  ),
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.NAVIGATION]: Navigation,
  [COMPONENTS_TYPES.LOGIN_BUTTON]: LoginButton,
  [COMPONENTS_TYPES.HEADER]: HeaderWrapper,
  [COMPONENTS_TYPES.LANGUAGE]: Language,
  [COMPONENTS_TYPES.NOTIFICATION_CENTER]: getAsyncImportWithFlag(
    () => import('../Header/components/NotificationCenter'),
    'NotificationCenter'
  ),
  [COMPONENTS_TYPES.NOTIFICATION_MESSAGES]: getAsyncImportWithFlag(
    () => import('../Notifications'),
    'Notifications'
  ),
  [COMPONENTS_TYPES.NOTIFICATION_MESSAGE_DETAILS]: getAsyncImportWithFlag(
    () => import('../Notifications/NotificationDetails'),
    'NotificationDetails'
  ),
  [COMPONENTS_TYPES.USER_BLOCK]: User,
  [COMPONENTS_TYPES.DEPOSIT_BUTTON]: getAsyncImportWithFlag(
    () => import('../Header/components/DepositButton')
  ),
  [COMPONENTS_TYPES.BOTTOM_NAVIGATION_MENU]: getAsyncImportWithFlag(
    () => import('../BottomNavigationMenu')
  ),
  [COMPONENTS_TYPES.REGISTER_BUTTON]: getAsyncImportWithFlag(
    () => import('../Header/components/RegisterButton')
  ),
  [COMPONENTS_TYPES.FOOTER_MENU]: getAsyncImportWithFlag(
    () => import('../Footer/components/FooterMenu'),
    'FooterMenu'
  ),
  [COMPONENTS_TYPES.PAGE_SUBMENU]: getAsyncImportWithFlag(
    () => import('../PageSubmenu')
  ),
  [COMPONENTS_TYPES.BETS_CASINO_HISTORY]: getAsyncImportWithFlag(
    () => import('../BetsHistory/CasinoHistory')
  ),
  [COMPONENTS_TYPES.CASINO_DETAILS]: getAsyncImportWithFlag(
    () => import('../BetsHistory/CasinoDetails')
  ),
  [COMPONENTS_TYPES.PAGE_TITLE]: getAsyncImportWithFlag(
    () => import('../PersonalOffice/PageTitle')
  ),
  [COMPONENTS_TYPES.PROMOTIONS]: getAsyncImportWithFlag(
    () => import('../Promotions')
  ),
  [COMPONENTS_TYPES.RESPONSIBLE_GAMBLING]: getAsyncImportWithFlag(
    () => import('../ResponsibleGambling')
  ),
  [COMPONENTS_TYPES.PAGE_BACK]: getAsyncImportWithFlag(
    () => import('../PageBack')
  ),
  [COMPONENTS_TYPES.NAV_MENU]: getAsyncImportWithFlag(
    () => import('../NavigationMenu'),
    'NavigationMenu'
  ),
  [COMPONENTS_TYPES.BANNER]: getAsyncImportWithFlag(
    () => import('../BannerSwiper'),
    'Banner'
  ),
  [COMPONENTS_TYPES.TEASERS]: getAsyncImportWithFlag(
    () => import('../Teasers'),
    'Teasers'
  ),

  [COMPONENTS_TYPES.CASINO_GAMES]: getAsyncImportWithFlag(
    () => import('../../libs/games'),
    'CasinoGamesV2'
  ),
  [COMPONENTS_TYPES.GAME_PLAY]: getAsyncImportWithFlag(
    () => import('../../libs/games'),
    'GamePlayV2'
  ),
  [COMPONENTS_TYPES.GAME_LAUNCHER]: getAsyncImportWithFlag(
    () => import('../../libs/games'),
    'GameLauncherV2'
  ),

  [COMPONENTS_TYPES.PERSONAL_OFFICE_MENU]: getAsyncImportWithFlag(
    () => import('../account/PersonalOfficeMenu')
  ),

  [COMPONENTS_TYPES.BONUSES_SECTION]: getAsyncImportWithFlag(
    () => import('../../libs/bonuses'),
    'BonusesV2Section'
  ),
  [COMPONENTS_TYPES.BONUSES_HISTORY_SECTION]: getAsyncImportWithFlag(
    () => import('../../libs/bonuses'),
    'BonusesV2HistorySection'
  ),
  [COMPONENTS_TYPES.FUNDS_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('../../libs/bonuses'),
    'FundsBonusDetailsV2'
  ),
  [COMPONENTS_TYPES.BS_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('../../libs/bonuses'),
    'BsBonusDetailsV2'
  ),
  [COMPONENTS_TYPES.FREE_SPIN_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('../../libs/bonuses'),
    'FreeSpinBonusDetailsV2'
  ),
  [COMPONENTS_TYPES.RISK_FREE_BONUS_DETAILS]: getAsyncImportWithFlag(
    () => import('../../libs/bonuses'),
    'RiskFreeBonusDetailsV2'
  ),

  [COMPONENTS_TYPES.MOBILE_POPUP_MENU]: getAsyncImportWithFlag(
    () => import('../MobilePopupMenu')
  ),

  [COMPONENTS_TYPES.HEADER_CLOSE]: getAsyncImportWithFlag(
    () => import('../HeaderClose'),
    'HeaderClose'
  ),

  [COMPONENTS_TYPES.TRANSACTIONS_HISTORY]: getAsyncImportWithFlag(
    () => import('../../libs/payments'),
    'TransactionsHistory'
  ),
  [COMPONENTS_TYPES.SW_DEPOSIT]: getAsyncImportWithFlag(
    () => import('../../libs/payments'),
    'Deposit'
  ),
  [COMPONENTS_TYPES.SELL_CRYPTO]: getAsyncImportWithFlag(
    () => import('../../libs/payments'),
    'SellCrypto'
  ),
  [COMPONENTS_TYPES.BUY_CRYPTO]: getAsyncImportWithFlag(
    () => import('../../libs/payments'),
    'BuyCrypto'
  ),
  [COMPONENTS_TYPES.SW_WITHDRAW]: getAsyncImportWithFlag(
    () => import('../../libs/payments'),
    'Withdraw'
  ),
  [COMPONENTS_TYPES.BETS_SPORT_HISTORY]: getAsyncImportWithFlag(
    () => import('../BetsHistory/BetsHistory')
  ),
  [COMPONENTS_TYPES.BETS_DETAILS2]: getAsyncImportWithFlag(
    () => import('../BetsHistory/BetDetails')
  ),
  [COMPONENTS_TYPES.BET_SLIP]: getAsyncImportWithFlag(
    () => import('../BetSlip'),
    'BetSlip'
  ),
  [LOCAL_COMPONENTS_TYPES.SOCIAL_TESTS]: getAsyncImportWithFlag(
    () => import('../SocialTests')
  ),
  [LOCAL_COMPONENTS_TYPES.DEPOSIT_BY_FIAT]: getAsyncImportWithFlag(
    () => import('../../libs/payments/components/BuyFiat'),
    'BuyFiat'
  ),
  [LOCAL_COMPONENTS_TYPES.WITHDRAW_BY_FIAT]: getAsyncImportWithFlag(
    () => import('../../libs/payments/components/WithdrawFiat'),
    'WithdrawFiat'
  ),
  [COMPONENTS_TYPES.CASINO_CATEGORIES_SIDEBAR]: getAsyncImportWithFlag(
    () => import('../NavigationMenu'),
    'NavigationMenu'
  ), // TODO: remove this after migration to new nav menu
  [COMPONENTS_TYPES.NAVIGATION_MENU]: getAsyncImportWithFlag(
    () => import('../NavigationMenu'),
    'NavigationMenu'
  ),
  [COMPONENTS_TYPES.LOGO]: Logo,

  // Unique components for CC2 partner
  [CRYPTO_COMPONENTS_TYPES.SOCIAL_TESTS]: getAsyncImportWithFlag(
    () => import('../SocialTests')
  ),
  [CRYPTO_COMPONENTS_TYPES.MAIN_LOBBY_GAMES]: getAsyncImportWithFlag(
    () => import('../../libs/games'),
    'MainLobby'
  ),
  [CRYPTO_COMPONENTS_TYPES.MAIN_LOBBY_LOADER]: getAsyncImportWithFlag(
    () => import('../../libs/games'),
    'MainLobbyLoader'
  ),
  [CRYPTO_COMPONENTS_TYPES.POPULAR_SPORTS_WIDGET]: getAsyncImportWithFlag(
    () => import('../../libs/games/components/Widgets'),
    'PopularSports'
  ),
  [CRYPTO_COMPONENTS_TYPES.REAL_TIME_WINS_WIDGET]: getAsyncImportWithFlag(
    () => import('../../libs/games/components/Widgets'),
    'RealTimeWins'
  ),
  [CRYPTO_COMPONENTS_TYPES.RECENT_WINS_WIDGET]: getAsyncImportWithFlag(
    () => import('../../libs/games/components/Widgets'),
    'RecentWins'
  ),
  [CRYPTO_COMPONENTS_TYPES.DUAL_REDIRECTS_WIDGET]: getAsyncImportWithFlag(
    () => import('../../libs/games/components/Widgets'),
    'DualRedirects'
  )
};
