import { IGameLiveData } from '../../../types';

export interface IGameLiveDataSectionProps {
  isGameNameShown: boolean;
  gameName: string;
  gameLiveData: IGameLiveData;
  tags: string[];
  showTags?: boolean;
  isGameCardMinimised?: boolean;
}
