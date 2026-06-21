import { IGameLiveData } from '../../../types';

export interface IPragmaticLiveInfoProps {
  pragmaticLiveData: IGameLiveData;
  isGameCardMinimised?: boolean;
}

export interface LiveDataBetsSectionProps {
  isGameCardMinimised?: boolean;
  minBet: string;
  maxBet: string;
  currencySymbol: string;
}
