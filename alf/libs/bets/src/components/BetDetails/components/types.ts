import { ReactNode } from 'react';
import { BetElement, BetItem } from '../../../store';

export type BetDetailsElement = BetElement;

export type BetDetailsInfoBet = BetItem & {
  elements?: BetDetailsElement[];
  cardcontainerCcType?: number;
  eventsCount?: number;
  expressEventsCount?: number;
  cardDt?: number;
  listOfVariants?: Array<number | string>;
  cardCoef?: number | string;
  cardSumIn?: number | string;
  cardSumOut?: number | string;
  cardSumWin?: number | string;
  cardCurrency?: string;
  secondChanceCandidate?: boolean;
  taxSumIn?: number | string;
  taxSumOut?: number | string;
  riskFree?: boolean;
};

export type BetDetailsInfoProps = {
  bet: BetDetailsInfoBet;
  cardId?: number | string;
  isTaxesEnabled?: boolean;
  isShowDetailedTaxDropdown?: boolean;
  shouldCalculateCoef?: boolean;
  isExpandedMultiSystem?: boolean;
  enableCashout?: boolean;
};

export type BetDetailsTableProps = {
  elements?: BetDetailsElement[];
  cardType?: number | string;
};

export type BetDetailsCardListProps = {
  elements?: BetDetailsElement[];
  cardType?: number | string;
};

export type RenderBetListProps = {
  elements?: BetDetailsElement[];
  cardType?: number | string;
};

export type BetEventDetailsProps = {
  sportId?: number;
  sportName?: string;
  categoryName?: string;
  tournamentName?: string;
  eventDt?: number;
  cardType?: number | string;
  className?: string;
  fixed?: boolean;
  outcomeName?: string;
};

export type CellProps = {
  header: string;
  data: ReactNode;
  className?: string;
};

export type ExpandedCellProps = {
  header: string;
  data: string | number;
  currency?: string;
};

export type ExpandedBoxProps = {
  bet?: BetDetailsInfoBet;
};

export type ExpandedTaxesProps = {
  bet?: BetDetailsInfoBet;
  isWin?: boolean;
};

export type ExpandedMultiSystemProps = {
  cardId?: number | string;
  sBidTypes?: string[];
  isExpandedMultiSystem?: boolean;
  cardCurrency?: string;
};

export type ExpandedMultiSystemCellProps = {
  header?: string;
  data?: string[];
  amountField?: boolean;
};

export type MultiSystemWin = {
  minWin?: number | string;
  maxWin?: number | string;
};

export type MultiSystemDetails = {
  minMaxWins?: Record<string, MultiSystemWin>;
  systems?: Record<
    string,
    {
      combinations?: number | string;
      amount?: number | string;
    }
  >;
};

export type ParsedMultiSystemRow = Record<string, string[]>;
