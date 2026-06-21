import { Close } from '../common/Close';
import { BetLimitNotification } from '../libs/games/components/BetLimitNotification';
import { GameError } from '../libs/games/components/GameError';
import { GamingActivityConfirmationDialog } from '../libs/responsible-gambling/components/GamingActivityConfirmationDialog';
import DefaultToast from './Notification/DefaultToast';
import { DepositOnGameLaunchNotification } from './Notification/DepositOnGameLaunchNotification';
import { NotVerifiedStatusNotification } from './Notification/NotVerifiedStatusNotification';
import { QuickDepositNotification } from './Notification/QuickDepositNotification';
import { SocialRegisterRulesConfirmNotification } from './Notification/SocialRegisterRulesConfirmNotification';
import { VerifiedStatusNotification } from './Notification/VerifiedStatusNotification';
import { BCDepositForm } from './Payments/BC/Deposit';
import { BCWithdrawForm } from './Payments/BC/Withdraw';
import DigitalMethodsForm from './Payments/DigitalMethods';
import EpayDepositForm from './Payments/EpayDeposit';
import EpayWithdrawForm from './Payments/EpayWithdrawForm';
import FirstDepositInfoMessage from './Payments/FirstDepositInfoMessage';
import PaymentMethodSlide from './Payments/PaymentMethodSlide';
import { PaySenseDepositForm } from './Payments/PaySense';
import { ServiceProperties } from './Payments/ServiceProperties';
import { TerminalsForm } from './Payments/Terminals';
import { DocumentVerificationNotification } from './PersonalOffice/DocumentVerificationNotification';
import PhoneAndEmailVerification from './PersonalOffice/PhoneAndEmailVerification';
import EmailVerificationError from './PersonalOffice/PhoneAndEmailVerification/components/EmailVerificationError';
import EmailVerificationSuccess from './PersonalOffice/PhoneAndEmailVerification/components/EmailVerificationSuccess';
import { PromotionGamesSection } from './Promo/PromotionGamesSection';
import { PromotionsItemWrapper } from './Promo/PromotionsItemWrapper';
import { PromotionsSmallCard } from './Promo/PromotionsSmallCard';
import { TournamentItem } from './Promo/TournamentItem';
import { BonusHunterPromotions } from './BonusHunterPromotions';
import { BonusPopup } from './BonusPopup';
import { BonusSlider } from './BonusSlider';
import ConfirmModal from './ConfirmModal';
import { EmptyProfile } from './EmptyProfile';
import { ErrorPage } from './ErrorPage';
import { LeaveDepositConfirmPopup } from './LeaveDepositConfirmPopup';
import { PragmaticLiveInfo } from './PragmaticLiveInfo';
import ProfileMenu from './ProfileMenu';
import { Promotion } from './Promotion';
import { PromotionsEmptyState } from './PromotionsEmptyState';
import { PromotionsLobby } from './PromotionsLobby';
import { PromotionsTournamentsLobby } from './PromotionsTournamentsLobby';
import SessionExpiredPopup from './SessionExpiredPopup';
import Support from './Support';
import TransactionsHistoryCardList from './TransactionsHistoryCardList';
import TransactionsHistoryTable from './TransactionsHistoryTable';
import UserStatusComponent from './UserStatusComponent';

export const componentsConfig = {
  ErrorPage,
  PaymentMethodSlide,
  EpayDepositForm,
  DigitalMethodsForm,
  TerminalsForm,
  FirstDepositInfoMessage,
  EmptyProfile,
  UnverifiedUserWithdrawScreen: EmptyProfile,
  EpayWithdrawForm,
  PromotionsSmallCard,
  Support,
  TransactionsHistoryCardList,
  PromotionsEmptyState,
  BonusHunterPromotions,
  UserStatusComponent,
  SessionExpiredPopup,
  ServiceProperties,
  PragmaticLiveInfo,
  PromotionsTournamentsLobby,
  TournamentItem,
  GameError,
  PromotionGamesSection,
  DocumentVerificationNotification,
  Promotion,
  GamingActivityConfirmationDialog,
  BCDepositForm,
  BCWithdrawForm,
  BonusSlider,
  ConfirmModal,
  BonusPopup,
  ProfileMenu,
  BetLimitNotification,
  VerifiedStatusNotification,
  NotVerifiedStatusNotification,
  PromotionsLobby,
  PromotionsItemWrapper,
  DefaultToast,
  PhoneAndEmailVerification,
  EmailVerificationSuccess,
  EmailVerificationError,
  Close,
  TransactionsHistoryTable,
  DepositOnGameLaunchNotification,
  QuickDepositNotification,
  SocialRegisterRulesConfirmNotification,
  LeaveDepositConfirmPopup,
  PaySenseDepositForm
};
