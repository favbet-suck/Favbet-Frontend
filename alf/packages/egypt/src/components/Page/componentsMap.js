import { BonusPopup } from '@namespace/bonuses';
import { COMPONENTS_TYPES } from '@namespace/cms';
import {
  BsBonusDetailsV2,
  FreeSpinBonusDetailsV2,
  FundsBonusDetailsV2,
  RiskFreeBonusDetailsV2
} from '../../libs/bonuses';
import {
  CasinoGamesV2,
  GameLauncherV2,
  GamePlayV2,
  LobbyGamesV2
} from '../../libs/games';
import { Deposit, TransactionsHistory, Withdraw } from '../../libs/payments';
// import User from '../Header/components/User';
import {
  AllTypesBonusesHistoryList,
  AllTypesBonusesList
} from '../AllTypesBonuses';
import { Banner } from '../BannerSwiper';
import BetDetails from '../BetsHistory/BetDetails';
import BetsHistory from '../BetsHistory/BetsHistory';
import CasinoDetails from '../BetsHistory/CasinoDetails';
import CasinoHistory from '../BetsHistory/CasinoHistory';
import BottomNavigationMenu from '../BottomNavigationMenu';
import ChangePassword from '../ChangePassword';
import ChangePhoneNumber from '../ChangePhoneNumber';
import { Footer } from '../Footer';
import DepositButton from '../Header/components/DepositButton';
import HeaderWrapper from '../Header/components/HeaderWrapper';
import Language from '../Header/components/Language';
import LoginButton from '../Header/components/LoginButton';
import Navigation from '../Header/components/Navigation';
import { NotificationCenter } from '../Header/components/NotificationCenter';
import RegisterButton from '../Header/components/RegisterButton';
import { HeaderClose } from '../HeaderClose';
import { LiveFavoritesButton } from '../Live/components/LiveFavoritesButton';
import PreMatchFavoritesButton from '../Live/components/PreMatchFavoritesButton';
import LoginStepper from '../LoginStepper';
import MobilePopupMenu from '../MobilePopupMenu';
import { NavMenu } from '../NavMenu';
import { CasinoCategoriesSidebar } from '../NavMenu/components/CasinoCategoriesSidebar';
import { NotificationMessages } from '../NotificationMessages';
import { NotificationDetails } from '../NotificationMessages/NotificationDetails';
import PageBack from '../PageBack';
import PageSubmenu from '../PageSubmenu';
import PasswordRecovery from '../PasswordRecovery';
import PageTitle from '../PersonalOffice/PageTitle';
import ProfileData from '../PersonalOffice/ProfileData';
import PersonalOfficeMenu from '../PersonalOfficeMenu';
import PopularSports from '../PopularSports';
import Promotions from '../Promotions';
import Register from '../Register';
import ResponsibleGambling from '../ResponsibleGambling';
import { Teasers } from '../Teasers';

export const EGYPT_COMPONENTS_TYPES = {
  LOBBY_GAMES: 'lobby-games',
  POPULAR_SPORTS_CAROUSEL: 'popular-sports-carousel'
};

export const pageComponentsMap = {
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: ChangePassword,
  [COMPONENTS_TYPES.LOGIN_STEPPER]: LoginStepper,
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.NAVIGATION]: Navigation,
  [COMPONENTS_TYPES.LOGIN_BUTTON]: LoginButton,
  [COMPONENTS_TYPES.HEADER]: HeaderWrapper,
  [COMPONENTS_TYPES.LANGUAGE]: Language,
  [COMPONENTS_TYPES.DEPOSIT_BUTTON]: DepositButton,
  [COMPONENTS_TYPES.BOTTOM_NAVIGATION_MENU]: BottomNavigationMenu,
  [COMPONENTS_TYPES.REGISTER_BUTTON]: RegisterButton,
  [COMPONENTS_TYPES.PAGE_SUBMENU]: PageSubmenu,
  [COMPONENTS_TYPES.ALL_TYPES_BONUSES_LIST]: AllTypesBonusesList,
  [COMPONENTS_TYPES.ALL_TYPES_BONUSES_HISTORY]: AllTypesBonusesHistoryList,
  [COMPONENTS_TYPES.NOTIFICATION_MESSAGES]: NotificationMessages,
  [COMPONENTS_TYPES.NOTIFICATION_MESSAGE_DETAILS]: NotificationDetails,
  [COMPONENTS_TYPES.NOTIFICATION_CENTER]: NotificationCenter,
  [COMPONENTS_TYPES.BETS_CASINO_HISTORY]: CasinoHistory,
  [COMPONENTS_TYPES.CASINO_DETAILS]: CasinoDetails,
  [COMPONENTS_TYPES.PAGE_TITLE]: PageTitle,
  [COMPONENTS_TYPES.PROMOTIONS]: Promotions,
  [COMPONENTS_TYPES.RESPONSIBLE_GAMBLING]: ResponsibleGambling,
  [COMPONENTS_TYPES.PAGE_BACK]: PageBack,
  [COMPONENTS_TYPES.CASINO_CATEGORIES_SIDEBAR]: CasinoCategoriesSidebar,
  [COMPONENTS_TYPES.NAV_MENU]: NavMenu,
  [COMPONENTS_TYPES.BANNER]: Banner,
  [COMPONENTS_TYPES.TEASERS]: Teasers,

  [COMPONENTS_TYPES.CASINO_GAMES]: CasinoGamesV2,
  [COMPONENTS_TYPES.GAME_PLAY]: GamePlayV2,
  [COMPONENTS_TYPES.GAME_LAUNCHER]: GameLauncherV2,

  [COMPONENTS_TYPES.PERSONAL_OFFICE_MENU]: PersonalOfficeMenu,
  [COMPONENTS_TYPES.CHANGE_PHONE_NUMBER]: ChangePhoneNumber,
  [COMPONENTS_TYPES.PWB_TRIGGERS_POPUP]: BonusPopup,

  [COMPONENTS_TYPES.FUNDS_BONUS_DETAILS]: FundsBonusDetailsV2,
  [COMPONENTS_TYPES.FREE_SPIN_BONUS_DETAILS]: FreeSpinBonusDetailsV2,
  [COMPONENTS_TYPES.RISK_FREE_BONUS_DETAILS]: RiskFreeBonusDetailsV2,
  [COMPONENTS_TYPES.BS_BONUS_DETAILS]: BsBonusDetailsV2,

  [COMPONENTS_TYPES.MOBILE_POPUP_MENU]: MobilePopupMenu,

  [COMPONENTS_TYPES.HEADER_CLOSE]: HeaderClose,

  [COMPONENTS_TYPES.BETS_SPORT_HISTORY]: BetsHistory,
  [COMPONENTS_TYPES.BETS_DETAILS2]: BetDetails,

  [COMPONENTS_TYPES.SW_DEPOSIT]: Deposit,
  [COMPONENTS_TYPES.SW_WITHDRAW]: Withdraw,
  [COMPONENTS_TYPES.TRANSACTIONS_HISTORY]: TransactionsHistory,
  [COMPONENTS_TYPES.PRE_MATCH_FAVORITES_BUTTON]: PreMatchFavoritesButton,
  [COMPONENTS_TYPES.LIVE_FAVORITES_BUTTON]: LiveFavoritesButton,

  // Custom components for egypt provider
  [EGYPT_COMPONENTS_TYPES.LOBBY_GAMES]: LobbyGamesV2,
  [EGYPT_COMPONENTS_TYPES.POPULAR_SPORTS_CAROUSEL]: PopularSports
};
