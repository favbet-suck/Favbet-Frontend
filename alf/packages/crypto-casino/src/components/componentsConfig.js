import { ConfirmModalV2 } from '@namespace/common';
import { CompactErrorPage } from '@namespace/layout';
import { CoreInstructionsPWA } from '@namespace/native-app';
import { ELEMENT_NAMES } from '@namespace/themes';
import { BonusesConvertationWrapper } from '../libs/bonuses';
import { BonusPopup } from '../libs/bonuses/components/BonusPopup';
import { GameError } from '../libs/games/components/GameError';
import { CancelButton as PasswordRecoveryCancelButton } from './AuthorizationModals/components/PasswordRecoveryModal/components/CancelButton';
import { BetsHistoryConvertedAmount } from './BetsHistory/BetsHistory/BetsHistoryConvertedAmount';
import { CasinoHistoryItem } from './BetsHistory/CasinoHistory/CasinoHistoryItem';
import { NoBetsFound } from './CasinoHistory/components/NoBetsFound';
import { NoData } from './common/NoData';
import { LanguageFlagComponent } from './Header/components/Language/components/LanguageFlagComponent';
import { LanguageSelectContent } from './Header/components/Language/components/SelectContent';
import { LanguageSelectTrigger } from './Header/components/Language/components/SelectTrigger';
import { NoLiveEvents } from './Live/components/NoLiveEvents';
import { DesktopMessage } from './Notification/DesktopMessage';
import { MobileMessage } from './Notification/MobileMessage';
import DigitalMethodsForm from './Payments/DigitalMethods';
import EpayDepositForm from './Payments/EpayDeposit';
import EpayWithdrawForm from './Payments/EpayWithdrawForm';
import FirstDepositInfoMessage from './Payments/FirstDepositInfoMessage';
import PaymentMethodSlide from './Payments/PaymentMethodSlide';
import { ServiceProperties } from './Payments/ServiceProperties';
import { TerminalsForm } from './Payments/Terminals';
import { DocumentVerificationNotification } from './PersonalOffice/DocumentVerificationNotification';
import { PromotionGamesSection } from './Promo/PromotionGamesSection';
import { PromotionsItemWrapper } from './Promo/PromotionsItemWrapper';
import { PromotionsSmallCard } from './Promo/PromotionsSmallCard';
import { TournamentItem } from './Promo/TournamentItem';
import { SearchModal } from './SearchPopup/components/SearchModal';
import { NoTransactionHistory } from './TransactionsHistoryCardList/components/NoTransactionHistory';
import { AfterRegistrationPopup } from './AfterRegistrationPopup';
import { ArticlesEmptyState } from './ArticlesEmptyState';
import { BetAmount } from './BetAmount';
import { BetSlip } from './BetSlip';
import { BonusHunterPromotions } from './BonusHunterPromotions';
import { Close } from './Close';
import { EmailConfirmation } from './EmailConfirmation';
import EmptyProfile from './EmptyProfile';
import { MaintenancePopup } from './MaintenancePopup';
import { PasswordRulesList } from './PasswordRulesList';
import ProfileMenu from './ProfileMenu';
import { Promotion } from './Promotion';
import { PromotionsEmptyStateCompact } from './PromotionsEmptyStateCompact';
import { PromotionsLobby } from './PromotionsLobby';
import { PromotionsTournamentsLobby } from './PromotionsTournamentsLobby';
import { RecentlyCompletedPromotions } from './RecentlyCompletedPromotions';
import Support from './Support';
import UserStatusComponent from './UserStatusComponent';
import { WagerContent } from './WagerContent';

export const componentsConfig = {
  Close,
  // older
  ErrorPage: CompactErrorPage,
  PaymentMethodSlide,
  EpayDepositForm,
  DigitalMethodsForm,
  TerminalsForm,
  FirstDepositInfoMessage,
  EmptyProfile,
  EpayWithdrawForm,
  PromotionsSmallCard,
  Support,
  SearchModal,
  PromotionsEmptyState: PromotionsEmptyStateCompact,
  BonusHunterPromotions,
  UserStatusComponent,
  DesktopMessage,
  MobileMessage,
  ServiceProperties,
  PromotionsTournamentsLobby,
  TournamentItem,
  PromotionGamesSection,
  DocumentVerificationNotification,
  Promotion,
  LanguageSelectTrigger,
  LanguageSelectContent,
  LanguageFlagComponent,
  WagerContent,
  CasinoHistoryItem,
  RecentlyCompletedPromotions,
  EmailConfirmation,
  GameError,
  NoBetsCasinoFound: NoBetsFound,
  NoTransactionHistory,
  PromotionsLobby,
  PromotionsItemWrapper,
  BetsHistoryConvertedAmount,
  ProfileMenu,
  InstructionsPWA: CoreInstructionsPWA,
  PasswordRulesList,
  PasswordRecoveryCancelButton,
  BonusPopup,
  ConfirmModal: ConfirmModalV2,
  FastBetSlip: BetSlip,
  PromotionsNoData: NoData,
  NoLiveEvents,
  BetAmount,
  ArticlesEmptyState,
  MaintenancePopup,
  BonusesConvertationWrapper,

  [ELEMENT_NAMES.AFTER_REGISTRATION_POPUP]: AfterRegistrationPopup
};
