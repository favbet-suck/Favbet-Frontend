export type PromoType = 'promotion' | 'tournament' | 'bonus';

export type PromoItem = {
  itemId: string;
  userSegments: string[];
};

export type PromoItemList = {
  [itemId: string]: PromoItem;
};

export type PromoCategory = {
  categoryNameTranslationKey: string;
  categoryName: string;
  list: PromoItemList;
  userSegments: string[];
};

export type PromoCategories = {
  [categoryName: string]: PromoCategory;
};

export type PromoConfigItem = {
  enabled: boolean;
  placeholderImage: string;
  categories?: PromoCategory[];
  list?: PromoItemList;
  showAvailableActiveCategories?: boolean;
  showCounterActive?: boolean;
  pageURL?: string;
  logoURL?: string;
  titleTranslationKey?: string;
  userSegments?: string[];
};

export type RecentlyCompletedPromoConfigItem = {
  showRecentlyCompletedPromotions: boolean;
  list: PromoItemList;
};

export type PromoConfig = {
  bonuses?: PromoConfigItem;
  promotions?: PromoConfigItem;
  tournaments?: PromoConfigItem;
  widget?: PromoConfigItem;
  tabsPosition?: string[];
};

export type PromoTabsConfig = {
  bonuses: PromoConfigItem;
  promotions: PromoConfigItem;
  tournaments: PromoConfigItem;
};

export type RecentlyCompletedPromoConfig = {
  [categoryName: string]: RecentlyCompletedPromoConfigItem;
};

type QualificationProgress = {
  bets: number | null;
  qualificationBets: number | null;
  potentialPoints: number | null;
};

type User = {
  participant: boolean;
  qualified: boolean;
  qualificationProgress: QualificationProgress;
  blocked: boolean;
};

type Leaderboard = {
  place: number;
  userId: number;
  points: number;
};

export type Tournament = {
  id: string | number;
  name: string;
  status: string;
  dateStart: string;
  dateEnd: string;
  types: string[];
  user: User;
  leaderboard: Leaderboard[] | null;
};

export type ParsedTournaments = {
  [id: string]: Tournament;
};

export type TabsNames = ['bonuses', 'promotions', 'tournaments'];

export type TournamentsResponse = {
  tournaments: ParsedTournaments;
};
