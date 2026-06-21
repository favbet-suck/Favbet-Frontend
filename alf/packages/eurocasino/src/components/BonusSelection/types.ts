export type Slide = {
  id: string;
  type: string;
  image: string;
  bonusValueKey: string;
  defaultBonusValueKey: string;
  betterBonusValueKey: string;
  depositAmount: number;
  campaignId: string;
};

export type Bonus = {
  campaignId: string;
  bonusId: string;
  bonusValueKey: string;
  depositAmount: number;
};

export type SelectBonusPageType = {
  onNextStep?: () => void;
};
