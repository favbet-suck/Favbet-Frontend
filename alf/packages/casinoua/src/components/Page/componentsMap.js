import { COMPONENTS_TYPES } from '@namespace/cms';
import {
  BonusesV2HistorySection,
  BonusesV2Section,
  BsBonusDetailsV2,
  FreeSpinBonusDetailsV2,
  FundsBonusDetailsV2
} from '../../libs/bonuses';
import {
  CasinoCategoriesSidebarContainer,
  CasinoGamesSearch,
  CasinoGamesV2,
  GameLauncherV2,
  GamePlayV2,
  HallOfFame
} from '../../libs/games';
import Limit from '../../libs/responsible-gambling/components/Limits';
import RealityCheck from '../../libs/responsible-gambling/components/RealityCheck';
import ResponsibleGambling from '../../libs/responsible-gambling/components/ResponsibleGambling';
import SelfExclusion from '../../libs/responsible-gambling/components/SelfExclusion';
import PersonalOfficeMenu from '../account/PersonalOfficeMenu';
import Banner from '../Banner';
import BonusSelection from '../BonusSelection';
import BottomNavigationMenu from '../BottomNavigationMenu';
import CasinoDetails from '../CasinoDetails';
import CasinoHistory from '../CasinoHistory';
import ChangePassword from '../ChangePassword';
import Footer from '../Footer';
import FooterBreadCrumbsMicrodata from '../FooterBreadCrumbsMicrodata';
import FooterClock from '../FooterClock';
import FooterMenu from '../FooterMenu';
import GamingActivity from '../GamingActivity';
import DepositButton from '../Header/components/DepositButton';
import HeaderBonusTimer from '../Header/components/HeaderBonusTimer';
import HeaderCustomerSupport from '../Header/components/HeaderCustomerSupport';
import HeaderSmarticoInbox from '../Header/components/HeaderSmarticoInbox';
import HeaderWrapper from '../Header/components/HeaderWrapper';
import LoginButton from '../Header/components/LoginButton';
import Navigation from '../Header/components/Navigation';
import RegisterButton from '../Header/components/RegisterButton';
import User from '../Header/components/User';
import LoginStepper from '../LoginStepper';
import MailInbox from '../MailInbox';
import MailMessageDetails from '../MailMessageDetails';
import MailOutbox from '../MailOutbox';
import MandatoryLimit from '../MandatoryLimit';
import MandatoryLimitGameRestrictions from '../MandatoryLimitGameRestrictions';
import MobileAppBanner from '../MobileAppBanner';
import MobilePopupMenu from '../MobilePopupMenu';
import PageBack from '../PageBack';
import PageSubmenu from '../PageSubmenu';
import PasswordRecovery from '../PasswordRecovery';
import DiiaVerification from '../PersonalOffice/DiiaVerification';
import PageTitle from '../PersonalOffice/PageTitle';
import AdditionalInformationRequired from '../PersonalOffice/ProfileAccountVerification';
import FailureUpload from '../PersonalOffice/ProfileAccountVerification/components/FailureUpload';
import VerificationSuccessUpload from '../PersonalOffice/ProfileAccountVerification/components/SuccessUpload';
import ProfileData from '../PersonalOffice/ProfileData';
import Promotions from '../Promotions';
import Register from '../Register';
import RestrictedAccess from '../RestrictedAccess';

export const pageComponentsMap = {
  [COMPONENTS_TYPES.MOBILE_APP_BANNER]: MobileAppBanner,
  [COMPONENTS_TYPES.PROFILE_DATA]: ProfileData,
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_SUCCESS]:
    VerificationSuccessUpload,
  [COMPONENTS_TYPES.ADDITIONAL_INFORMATION_REQUIRED]:
    AdditionalInformationRequired,
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_SUCCESS]:
    VerificationSuccessUpload,
  [COMPONENTS_TYPES.PROFILE_DOCUMENTS_VERIFICATION_FAILURE]: FailureUpload,
  [COMPONENTS_TYPES.PASSWORD_RECOVERY]: PasswordRecovery,
  [COMPONENTS_TYPES.CHANGE_PASSWORD]: ChangePassword,
  [COMPONENTS_TYPES.LOGIN_STEPPER]: LoginStepper,
  [COMPONENTS_TYPES.REGISTER]: Register,
  [COMPONENTS_TYPES.MANDATORY_LIMIT]: MandatoryLimit,
  [COMPONENTS_TYPES.VERIFICATION_SUCCESS_UPLOAD]: VerificationSuccessUpload,
  [COMPONENTS_TYPES.FOOTER]: Footer,
  [COMPONENTS_TYPES.NAVIGATION]: Navigation,
  [COMPONENTS_TYPES.LOGIN_BUTTON]: LoginButton,
  [COMPONENTS_TYPES.HEADER]: HeaderWrapper,
  [COMPONENTS_TYPES.HEADER_CUSTOMER_SUPPORT]: HeaderCustomerSupport,
  [COMPONENTS_TYPES.HEADER_SMARTICO_INBOX]: HeaderSmarticoInbox,
  [COMPONENTS_TYPES.HEADER_BONUS_TIMER]: HeaderBonusTimer,
  [COMPONENTS_TYPES.USER_BLOCK]: User,
  [COMPONENTS_TYPES.DEPOSIT_BUTTON]: DepositButton,
  [COMPONENTS_TYPES.BOTTOM_NAVIGATION_MENU]: BottomNavigationMenu,
  [COMPONENTS_TYPES.REGISTER_BUTTON]: RegisterButton,
  [COMPONENTS_TYPES.FOOTER_MENU]: FooterMenu,
  [COMPONENTS_TYPES.FOOTER_CLOCK]: FooterClock,
  [COMPONENTS_TYPES.PAGE_SUBMENU]: PageSubmenu,
  [COMPONENTS_TYPES.MESSAGES_INBOX]: MailInbox,
  [COMPONENTS_TYPES.MESSAGES_SENT]: MailOutbox,
  [COMPONENTS_TYPES.MESSAGE_PREVIEW]: MailMessageDetails,
  [COMPONENTS_TYPES.BETS_CASINO_HISTORY]: CasinoHistory,
  [COMPONENTS_TYPES.CASINO_DETAILS]: CasinoDetails,
  [COMPONENTS_TYPES.PAGE_TITLE]: PageTitle,
  [COMPONENTS_TYPES.PROMOTIONS]: Promotions,

  [COMPONENTS_TYPES.RESPONSIBLE_GAMBLING]: ResponsibleGambling,
  [COMPONENTS_TYPES.SELF_EXCLUSION]: SelfExclusion,
  [COMPONENTS_TYPES.LIMIT]: Limit,
  [COMPONENTS_TYPES.REALITY_CHECK]: RealityCheck,
  [COMPONENTS_TYPES.GAMING_ACTIVITY]: GamingActivity,

  [COMPONENTS_TYPES.PAGE_BACK]: PageBack,
  [COMPONENTS_TYPES.CASINO_CATEGORIES_SIDEBAR]:
    CasinoCategoriesSidebarContainer,

  [COMPONENTS_TYPES.CASINO_GAMES]: CasinoGamesV2,
  [COMPONENTS_TYPES.GAME_PLAY]: GamePlayV2,
  [COMPONENTS_TYPES.GAME_LAUNCHER]: GameLauncherV2,

  [COMPONENTS_TYPES.PERSONAL_OFFICE_MENU]: PersonalOfficeMenu,
  [COMPONENTS_TYPES.BONUSES_SECTION]: BonusesV2Section,
  [COMPONENTS_TYPES.BONUSES_HISTORY_SECTION]: BonusesV2HistorySection,
  [COMPONENTS_TYPES.FUNDS_BONUS_DETAILS]: FundsBonusDetailsV2,
  [COMPONENTS_TYPES.BS_BONUS_DETAILS]: BsBonusDetailsV2,
  [COMPONENTS_TYPES.FREE_SPIN_BONUS_DETAILS]: FreeSpinBonusDetailsV2,

  [COMPONENTS_TYPES.MOBILE_POPUP_MENU]: MobilePopupMenu,

  [COMPONENTS_TYPES.MANDATORY_LIMIT_GAME_RESTRICTIONS]:
    MandatoryLimitGameRestrictions,

  [COMPONENTS_TYPES.FOOTER_BREADCRUMBS_MICRODATA]: FooterBreadCrumbsMicrodata,
  [COMPONENTS_TYPES.RESTRICTED_ACCESS]: RestrictedAccess,
  [COMPONENTS_TYPES.DIIA_VERIFICATION]: DiiaVerification,
  [COMPONENTS_TYPES.HALL_OF_FAME]: HallOfFame,
  [COMPONENTS_TYPES.BANNER]: Banner,
  [COMPONENTS_TYPES.BONUS_SELECTION]: BonusSelection,
  [COMPONENTS_TYPES.CASINO_GAMES_SEARCH]: CasinoGamesSearch
};
