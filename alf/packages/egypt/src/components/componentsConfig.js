import { EmailConfirmationStandalone } from '@namespace/account';
import { BonusPopup } from '@namespace/bonuses';
import { PromotionsEmptyStateCompact } from '@namespace/promotions';
import BonusCard from '../libs/bonuses/common/BonusCard';
import { GameError } from '../libs/games/components/GameError';
import {
  LimitPage,
  RealityCheckPage,
  SelfExclusionPage
} from '../libs/responsible-gambling';
import { CasinoHistoryItem } from './BetsHistory/CasinoHistory/CasinoHistoryItem';
import { NoBetsCasinoFound, NoBetsSportFound } from './BetsHistory/NoBetsFound';
import { NoData } from './common/NoData';
import { LanguageFlagComponent } from './Header/components/Language/components/LanguageFlagComponent';
import { LanguageSelectContent } from './Header/components/Language/components/SelectContent';
import { LanguageSelectTrigger } from './Header/components/Language/components/SelectTrigger';
import { NotificationBody } from './Notification/NotificationBody';
import { CancelButton as PasswordRecoveryCancelButton } from './PasswordRecovery/components/CancelButton';
import { PromotionGamesSection } from './Promo/PromotionGamesSection';
import { PromotionsItemWrapper } from './Promo/PromotionsItemWrapper';
import { PromotionsSmallCard } from './Promo/PromotionsSmallCard';
import { TournamentItem } from './Promo/TournamentItem';
import { NoTransactionHistory } from './TransactionsHistoryCardList/components/NoTransactionHistory';
import { BetLimitNotification } from './BetLimitNotification';
import { BetSlipTabs } from './BetSlipTabs';
import { BonusHunterPromotions } from './BonusHunterPromotions';
import { BonusSlider } from './BonusSlider';
import { BonusSliderItemDescription } from './BonusSliderItemDescription';
import { Close } from './Close';
import { ConfirmModal } from './ConfirmModal';
import { DownloadPWABanner } from './DownloadPWABanner';
import { ErrorPage } from './ErrorPage';
import { InstructionsPWA } from './InstructionsPWA';
import { PasswordRulesList } from './PasswordRulesList';
import { ProfileMenu } from './ProfileMenu';
import { Promotion } from './Promotion';
import { PromotionsLobby } from './PromotionsLobby';
import { PromotionsTournamentsLobby } from './PromotionsTournamentsLobby';
import { RecentlyCompletedPromotions } from './RecentlyCompletedPromotions';
import { SelfExcludedBlock } from './SelfExcludedBlock';
import Support from './Support';
import { UserMenu } from './UserMenu';
import { UserPopoverTrigger } from './UserPopoverTrigger';
import { WagerContent } from './WagerContent';
import { WelcomePackItemLabel } from './WelcomePackItemLabel';

export const componentsConfig = {
  Close,
  UserMenu,
  DownloadPWABanner,
  WelcomePackItemLabel,
  ErrorPage,
  PromotionsSmallCard,
  Support,
  PromotionsEmptyState: PromotionsEmptyStateCompact,
  BonusHunterPromotions,
  LimitPage,
  SelfExclusionPage,
  RealityCheckPage,
  PromotionsTournamentsLobby,
  TournamentItem,
  PromotionGamesSection,
  Promotion,
  BonusSlider,
  BonusSliderItemDescription,
  LanguageSelectTrigger,
  LanguageSelectContent,
  LanguageFlagComponent,
  WagerContent,
  CasinoHistoryItem,
  RecentlyCompletedPromotions,
  EmailConfirmation: EmailConfirmationStandalone,
  GameError,
  NoBetsSportFound,
  NoBetsCasinoFound,
  NoTransactionHistory,
  PromotionsLobby,
  PromotionsItemWrapper,
  UserPopoverTrigger,
  ProfileMenu,
  InstructionsPWA,
  PasswordRulesList,
  PasswordRecoveryCancelButton,
  BonusPopup,
  NotificationBody,
  ConfirmModal,
  BonusCard,
  BetLimitNotification,
  PromotionsNoData: NoData,
  SelfExcludedBlock,
  BetSlipTabs
};
