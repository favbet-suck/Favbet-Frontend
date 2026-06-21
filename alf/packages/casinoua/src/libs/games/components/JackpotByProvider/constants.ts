import amusnetClubsLevelImage from './images/levels/amusnetClubs.svg';
import amusnetDiamondsLevelImage from './images/levels/amusnetDiamonds.svg';
import amusnetHeartsLevelImage from './images/levels/amusnetHearts.svg';

export const JACKPOT_IDENTIFIERS = {
  EGT: 27
} as const;

export const PROVIDER_JP_TICK_DELAY_MS = 1500;

export const JACKPOT_LEVEL_IMAGE_INFO = {
  [JACKPOT_IDENTIFIERS.EGT]: {
    // mega, major, minor, mini
    levelsImages: [
      null,
      amusnetHeartsLevelImage,
      amusnetDiamondsLevelImage,
      amusnetClubsLevelImage
    ]
  }
} as const;
