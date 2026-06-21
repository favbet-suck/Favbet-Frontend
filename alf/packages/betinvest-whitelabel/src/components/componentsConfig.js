import { EmailConfirmationStandalone } from '@namespace/account';
import { BonusPopup } from '@namespace/bonuses';
import { ConfirmModalV2 } from '@namespace/common';
import { CompactErrorPage } from '@namespace/layout';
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
import { BonusHunterPromotions } from './BonusHunterPromotions';
import { PasswordRulesList } from './PasswordRulesList';
import ProfileMenu from './ProfileMenu';
import { Promotion } from './Promotion';
import { PromotionsLobby } from './PromotionsLobby';
import { PromotionsTournamentsLobby } from './PromotionsTournamentsLobby';
import { RecentlyCompletedPromotions } from './RecentlyCompletedPromotions';
import Support from './Support';
import { UserPopoverTrigger } from './UserPopoverTrigger';
import { WagerContent } from './WagerContent';
import { WelcomePackItemLabel } from './WelcomePackItemLabel';

export const componentsConfig = {
  WelcomePackItemLabel,
  ErrorPage: CompactErrorPage,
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
  PasswordRulesList,
  PasswordRecoveryCancelButton,
  BonusPopup,
  NotificationBody,
  ConfirmModal: ConfirmModalV2,
  BonusCard,
  PromotionsNoData: NoData
};
