import { IGameLiveData } from '../../../types';

export interface IPragmaticLiveInstantInfoProps {
  pragmaticInstantData: IGameLiveData;
  tags: string[];
  showTags?: boolean;
  isGameCardMinimised?: boolean;
}

export interface IGameTotalSeatsProps {
  tags: string[];
  showTags?: boolean;
  totalSeatedPlayers: number | undefined | null;
  isGameCardMinimised?: boolean;
}

export interface IGameWinsCoefsSectionProps {
  pragmaticInstantData?: IGameLiveData;
  isGameCardMinimised?: boolean;
}
