import { DateTime } from 'luxon';
import { EnabledPromoTypes } from '../../hooks/usePromotionsRoutes/types';
import { Leaderboard } from '../../tournamentsLeaderboardsStore/types';
import { ImagePerLanguage } from '../../utils/types';

export type SegmentedFeed = {
  category: string;
  feedName: string;
  userSegments: string[];
};

export type PromoItem = {
  itemId: string;
  userSegments: string[];
};

export type EnabledTagCategory = {
  categoryNameTranslationKey: string;
  categoryName: string;
  list: Record<string, PromoItem>;
  userSegments: string[];
};

export type EnabledTags = {
  [key: string]: EnabledTagCategory;
};

export type ParsedConfigCategory = {
  categoryNameTranslationKey: string;
  categoryName: string;
  list: Record<string, PromoItem>;
  userSegments: string[];
};

export type ParsedConfig = {
  [promoType: string]: {
    list?: Record<string, PromoItem>;
    enabled: boolean;
    placeholderImage: string;
    categories: Record<string, ParsedConfigCategory>;
    showAvailableActiveCategories?: boolean;
  };
};

export type LanguageImage = {
  _id: string;
  language: string;
  imageLink: string;
};

export type ImagesSettings = {
  defaultImageLink: string;
  imagesPerLanguage: LanguageImage[];
  defaultImageLinkDark: string;
  imageLink?: string;
  imageLinkDark?: string;
};

export type CurrencyImageSettings = {
  imageLink: string;
  imagesPerLanguage: LanguageImage[];
  imageLinkDark: string;
};

export type CurrencySettings = {
  _id?: string;
  currency: string;
  descriptionSnippetId?: string;
  descriptionTranslationKey?: string;
  tournamentPrize?: string;
  desktop?: CurrencyImageSettings;
  tablet?: CurrencyImageSettings;
  mobile?: CurrencyImageSettings;
};

export type FilteredSegments = (contentSegments: string[]) => boolean;

type BsBonusFields = {
  id: number;
  status: string;
  proposedAt: string;
  activatedAt: string | null;
  createdAt: string;
  deactivateAt: string | null;
  completedAt: string | null;
};

export type BonusDetails = {
  bonusId: number | string;
  freespinId?: number;
  bonusModelId?: number | string;
  bonusTemplateId?: number | string;
  bonusName: string;
  bonusTitle: string;
  bonusDescr: string;
  isCashback: boolean;
  bonusCount: number;
  bonusEndTime: {
    sec: number;
    usec: number;
  };
  imageUrl: string;
  promoPage: string;
  state: number;
  stateDesc: string;
  leadId: number;
  userId: number;
  fullName: string;
  currency: string;
  bonusSum?: string;
  inputBetCount: number;
  inputBetTotal: string;
  inputMaxCount: number;
  inputMaxTotal: string;
  incomeSum: string;
  outputBetCount: number;
  outputBetTotal: number | string;
  outputMaxCount: number;
  outputMaxTotal: number | string;
  bonusTime?: {
    sec: number;
    usec: number;
  };
  freespinTime?: {
    sec: number;
    usec: number;
  };
  incomeTime: {
    sec: number;
    usec: number;
  } | null;
  outputTime: {
    sec: number;
    usec: number;
  } | null;
  maxActivationTime: {
    sec: number;
    usec: number;
  };
  acceptMode: number;
  acceptModeDesc: string;
  rejectMode: number;
  rejectModeDesc: string;
  isWager: boolean;
  bonusMinSum: string;
  bonusMaxSum: string;
  incomeDepositMin: string;
  incomeDepositMax: string;
  outputBetType: number;
  limitCalcPercent?: number;
  bonusSourceType: string;
  allowPlayerToParticipate?: boolean;
  bonuses?: BsBonusFields[];
  templateName?: string;
  betType?: string[];
  isBonusRepeatable?: boolean;
  cantWagerAfterBonusTemplateEnds?: boolean;
  timeToActivate?: number;
  wagerMultiplier?: number;
  bonusType?: string;
  contentTemplate?: string;
  startedAt?: string;
  endedAt?: string;
  startedAtTimestamp?: number;
  endedAtTimestamp?: number;
};

type BonusItem = {
  type: string;
  data: BonusDetails;
  currency?: string;
};

export type UserParticipatedBonusesType = BonusItem[];

type PromoTag = {
  tagId: string;
  tagBackground: string;
  _id: string;
};

export type PromoTags = PromoTag[];

type DeviceImage = {
  image: string;
  imageDark?: string;
  imagesPerLanguage?: ImagePerLanguage[];
};

type PromotionPageItem = {
  item: string;
  bannerImage?: string;
  title?: string;
  desktop?: DeviceImage;
  tablet?: DeviceImage;
  mobile?: DeviceImage;
  translationKey?: string;
  defaultFeed?: string;
  category?: string;
  actionLink?: string;
  serviceUrl?: string;
  segmentedFeeds?: SegmentedFeed[];
  snippetId?: string;
  segmentedSnippets?: {
    snippetId: string;
    userSegments: string[];
  }[];
};

export type LeaderboardPrize = {
  prizeTranslationKey: string;
  placeFrom: number;
  placeTo: number;
  title?: string;
};

type InterestedPromo = {
  promoId: string;
};

export type QualificationProgress = {
  bets: number | null;
  qualificationBets: number | null;
  potentialPoints: number | null;
};

export type TournamentServiceInfoUser = {
  participant: boolean;
  qualified: boolean;
  qualificationProgress: QualificationProgress;
  blocked: boolean;
};

export type UseGetCardContentSettingsProps = {
  isLoggedIn: boolean;
  tournamentUserInfo: TournamentServiceInfoUser;
  isTournamentStarted: boolean;
  isTournamentFinished: boolean;
  showTakePart: boolean;
  leaderboard?: boolean;
  showLeaderboardAtLobby?: boolean;
};

export type TournamentServiceInfo = {
  id: number;
  name: string;
  status: string;
  dateStart: string;
  dateEnd: string;
  types: string[];
  user: TournamentServiceInfoUser;
  leaderboard: Leaderboard[] | null;
};

export type PromotionType = {
  _id: string;
  promoId: string;
  type: string;
  enabled: boolean;
  showTakePart: boolean;
  tags: string[];
  showTimerInsteadPeriod: boolean;
  showLeaderboardAtLobby: boolean;
  showFrom: string;
  showTo: string;
  titleTranslationKey: string;
  desktop: ImagesSettings;
  tablet: ImagesSettings;
  mobile: ImagesSettings;
  defaultDescriptionTranslationKey: string;
  defaultDescriptionSnippetId: string;
  settingsPerCurrency: CurrencySettings[];
  promotionPageItems?: PromotionPageItem[];
  mayBeInterestedIn?: InterestedPromo[];
  imagesPerLanguage?: ImagePerLanguage[];
  leaderboardPrizes?: LeaderboardPrize[];
  userSegments?: string[];
  setSchedule?: boolean;
  isBonusRepeatable?: boolean;
  periodStart: string;
  periodEnd: string;
  startTime?: string | null;
  endTime?: string | null;
  repeatEvery: number;
  period: string;
  system: string;
  daysOfWeek: string[];
  showDateWhenActive: boolean;
  bonusTemplateId: string;
  frequency: string;
  limitPerPlayer: number | null;
  nDays?: number | null;
  frequencyDays?: number | null;
  repetitionsTotal: string;
  actionLink?: string;
  defaultImageLink?: string;
  defaultImageLinkDark?: string;
  bonusCount?: number;
  possibleBonusActivationTime?: DateTime;
  tournamentId?: string | number;
  isBonusFinished?: boolean;
  isBonusActive?: boolean;
  bonusId?: number;
  crmType?: string;
  bonusSourceType?: string;
  originalPeriodStart?: string;
  defaultDescription?: string;
  defaultDescriptionSnippet?: string;
  title?: string;
  imageLink?: string;
  imageLinkDark?: string;
};

export type PromotionsState = {
  promotions: PromotionType[];
  tournaments: PromotionType[];
  recentlyCompletedPromotions: PromotionType[];
  similarPromotions: PromotionType[];
  bonuses: PromotionType[];
  enabledPromoTypes: EnabledPromoTypes;
  activeTag: string;
  isPromosLoaded: boolean;
  isTournamentsLoaded: boolean;
  isTournamentsLoading: boolean;
  isPromoBonusesLoaded: boolean;
  isCompleted: boolean;
  isPromoLoadedByFetch: boolean;
};

export type Selector<S> = (state: PromotionsState) => S;

type SiteConfig = {
  defaultCurrency: string;
};

export type SiteSettings = {
  siteConfig: SiteConfig;
  promoTags?: PromoTags;
};

type CustomClassNamesType = {
  promotionsItemContainer?: string;
  similarPromo?: string;
  layoutBtn?: string;
  layout?: string;
  promoImage?: string;
};

export type PromoItemWrapperProps = {
  promo: PromotionType;
  isSimilarPromo?: boolean;
  currentPromo?: string;
  tagPath?: string;
  index?: number;
  gap?: number;
  customClassNames?: CustomClassNamesType;
  isNeedWideImage?: boolean;
  isNeedLink?: boolean;
  className?: string;
  tournamentCardSize?: string;
  promoItemActiveId?: string;
  togglePromoItem?: (promoId: string) => void;
  activeTag?: string;
};

export type PromotionsPlexProps = {
  refetch?: boolean;
  promoIds?: string | string[];
  types?: string;
  platform: string;
  language: string;
};
