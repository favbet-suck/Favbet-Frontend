export const TOURNAMENTS_LIVE_TAG_ID = 'tournamentsLive';
export const PROMOTIONS_GIFT_TAG_ID = 'promotionsGift';
export const BONUS_BUY_TAG_ID = 'bonusBuy';
export const SMARTICO_MISSIONS_TAG_ID = 'smarticoMissions';
export const SMARTICO_STORE_TAG_ID = 'smarticoStore';
export const SMARTICO_DAILY_LOOTBOX_TAG_ID = 'smarticoDailyLootbox';
export const SMARTICO_LEVELS_TAG_ID = 'smarticoLevels';
export const SMARTICO_LOYALTY_TAG_ID = 'smarticoLoyalty';
export const SMARTICO_WHEEL_TAG_ID = 'smarticoWheelOfFortune';

export const HEADER_LOGO_TYPE = {
  IMAGE: 'image',
  ICON: 'icon'
};

export const HEADER_LOGO_MAP = {
  [PROMOTIONS_GIFT_TAG_ID]: {
    type: HEADER_LOGO_TYPE.ICON,
    defaultLogo: 'icons/general/bonuses2',
    activeLogo: 'icons/general/bonuses2'
  },
  [BONUS_BUY_TAG_ID]: {
    type: HEADER_LOGO_TYPE.ICON,
    defaultLogo: 'icons/categories/buy_bonus',
    activeLogo: 'icons/categories/buy_bonus'
  },
  [SMARTICO_MISSIONS_TAG_ID]: {
    type: HEADER_LOGO_TYPE.IMAGE,
    defaultLogo: '/minio/navigationmenu/navmenu/missions.svg',
    activeLogo: '/minio/navigationmenu/navmenu/missions_active.svg'
  },
  [SMARTICO_DAILY_LOOTBOX_TAG_ID]: {
    type: HEADER_LOGO_TYPE.IMAGE,
    defaultLogo: '/minio/navigationmenu/navmenu/dailyLootbox.svg',
    activeLogo: '/minio/navigationmenu/navmenu/dailyLootbox_active.svg'
  },
  [SMARTICO_LEVELS_TAG_ID]: {
    type: HEADER_LOGO_TYPE.IMAGE,
    defaultLogo: '/minio/navigationmenu/navmenu/levels.svg',
    activeLogo: '/minio/navigationmenu/navmenu/levels_active.svg'
  },
  [SMARTICO_LOYALTY_TAG_ID]: {
    type: HEADER_LOGO_TYPE.IMAGE,
    defaultLogo: '/minio/navigationmenu/navmenu/loyalty.svg',
    activeLogo: '/minio/navigationmenu/navmenu/loyalty_active.svg'
  },
  [SMARTICO_STORE_TAG_ID]: {
    type: HEADER_LOGO_TYPE.IMAGE,
    defaultLogo: '/minio/navigationmenu/navmenu/store.svg',
    activeLogo: '/minio/navigationmenu/navmenu/store_active.svg'
  },
  [SMARTICO_WHEEL_TAG_ID]: {
    type: HEADER_LOGO_TYPE.IMAGE,
    defaultLogo: '/minio/navigationmenu/navmenu/wheelOfFortune.svg',
    activeLogo: '/minio/navigationmenu/navmenu/wheelOfFortune_active.svg'
  }
};
