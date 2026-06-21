import { Close } from '../common/Close';
import { BetLimitNotification } from '../libs/games/components/BetLimitNotification';
import { GameError } from '../libs/games/components/GameError';
import { CasinoHeader } from './CasinoHistory/components/GameSectionResult/components/CasinoHeader';
import { CasinoHistoryItem } from './CasinoHistory/components/GameSectionResult/components/CasinoHistoryItem';
import { NoBetsFound } from './CasinoHistory/components/NoBetsFound';
import { CustomWithdrawalErrorNotification } from './Notification/CustomWithdrawalErrorNotification';
import DefaultToast from './Notification/DefaultToast';
import { DepositOnGameLaunchNotification } from './Notification/DepositOnGameLaunchNotification';
import { NotVerifiedStatusNotification } from './Notification/NotVerifiedStatusNotification';
import { QuickDepositNotification } from './Notification/QuickDepositNotification';
import { SocialRegisterRulesConfirmNotification } from './Notification/SocialRegisterRulesConfirmNotification';
import { VerifiedStatusNotification } from './Notification/VerifiedStatusNotification';
import { AvePayWithdrawForm } from './Payments/AvePay/Withdraw';
import { BCDepositForm } from './Payments/BC/Deposit';
import { BCWithdrawForm } from './Payments/BC/Withdraw';
import { CryptoCurrencyDepositForm } from './Payments/CryptoCurrency/Deposit';
import { CryptoCurrencyWithdrawForm } from './Payments/CryptoCurrency/Withdraw';
import DigitalMethodsForm from './Payments/DigitalMethods';
import EpayDepositForm from './Payments/EpayDeposit';
import EpayWithdrawForm from './Payments/EpayWithdrawForm';
import FirstDepositInfoMessage from './Payments/FirstDepositInfoMessage';
import { GetaPayIbanWithdrawForm } from './Payments/GetaPayIban/Withdraw';
import ApplePayPaymentMethodForm from './Payments/PaymentMethods/Deposit/ApplePayPaymentMethod';
import { CryptoCurrencyPaymentMethodForm } from './Payments/PaymentMethods/Deposit/CryptoCurrencyPaymentMethod';
import P2PPaymentMethodForm from './Payments/PaymentMethods/Deposit/P2PPaymentMethod';
import { CryptoCurrencyWithdrawPaymentMethodForm } from './Payments/PaymentMethods/Withdraw/CryptoCurrencyWithdrawPaymentMethod';
import IbanTransferWithdrawPaymentMethodForm from './Payments/PaymentMethods/Withdraw/IbanTransferWithdrawPaymentMethod';
import P2PWithdrawPaymentMethodForm from './Payments/PaymentMethods/Withdraw/P2PWithdrawPaymentMethod';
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
import { TournamentItem } from './Promo/TournamentItem';
import { BonusHunterPromotions } from './BonusHunterPromotions';
import BonusPopup from './BonusPopup';
import BonusSelector from './BonusSelector';
import ConfirmModal from './ConfirmModal';
import { DisconnectedPopup } from './DisconnectedPopup';
import { EmptyProfile } from './EmptyProfile';
import { ErrorPage } from './ErrorPage';
import FullScreenLeftMenu from './FullScreenLeftMenu';
import { LeaveDepositConfirmPopup } from './LeaveDepositConfirmPopup';
import { LeaveModal } from './LeaveModal';
import { NoTransactionsFound } from './NoTransactionsFound';
import { PasswordRulesList } from './PasswordRulesList';
import { PragmaticLiveInfo } from './PragmaticLiveInfo';
import ProfileMenu from './ProfileMenu';
import { Promotion } from './Promotion';
import { PromotionsEmptyState } from './PromotionsEmptyState';
import { PromotionsLobby } from './PromotionsLobby';
import { PromotionsTournamentsLobby } from './PromotionsTournamentsLobby';
import { RecentlyCompletedPromotions } from './RecentlyCompletedPromotions';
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
  CryptoCurrencyDepositForm,
  CryptoCurrencyWithdrawForm,
  CryptoCurrencyPaymentMethodForm,
  P2PPaymentMethodForm,
  ApplePayPaymentMethodForm,
  P2PWithdrawPaymentMethodForm,
  IbanTransferWithdrawPaymentMethodForm,
  CryptoCurrencyWithdrawPaymentMethodForm,
  AvePayWithdrawForm,
  GetaPayIbanWithdrawForm,
  TerminalsForm,
  FirstDepositInfoMessage,
  EmptyProfile,
  UnverifiedUserWithdrawScreen: EmptyProfile,
  EpayWithdrawForm,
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
  BCDepositForm,
  BCWithdrawForm,
  BonusSlider: BonusSelector,
  ConfirmModal,
  RecentlyCompletedPromotions,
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
  NoBetsFound,
  Close,
  TransactionsHistoryTable,
  DepositOnGameLaunchNotification,
  QuickDepositNotification,
  SocialRegisterRulesConfirmNotification,
  LeaveDepositConfirmPopup,
  PaySenseDepositForm,
  PasswordRulesList,
  FullScreenLeftMenu,
  LeaveModal,
  CasinoHistoryItem,
  CustomWithdrawalErrorNotification,
  CasinoHeader,
  DisconnectedPopup,
  NoTransactionsFound
};
