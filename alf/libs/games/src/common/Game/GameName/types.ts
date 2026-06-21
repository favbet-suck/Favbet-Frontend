import { IGameLiveData } from '../../../types';

export interface IGameNameProps {
  gameName: string;
  gameLiveData: IGameLiveData;
  isGameCardMinimised?: boolean;
}
