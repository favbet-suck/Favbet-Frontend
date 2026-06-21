import { BetElement, BetId, BetItem } from '../../../store';

export type BetDetails = BetItem & {
  elements?: BetElement[];
  cardId?: BetId;
  cardcontainerCcType?: number;
  listOfVariants?: Array<number | string> | null;
  expressEventsCount?: number;
  eventsCount?: number;
  cardResult?: string;
  cardCurrency?: string;
  cardCoef?: number | string;
  cardSumIn?: number | string;
  cardSumOut?: number | string;
  cardSumWin?: number | string;
  cardDt?: number;
  secondChanceCandidate?: boolean;
  cardType?: string;
  cardTypeKey?: string;
};
