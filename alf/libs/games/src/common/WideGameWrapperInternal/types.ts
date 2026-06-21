import { IGameWithPlaceholder } from '../../types';
import { IGameProps } from '../types';

export interface IWideGameWrapperInternalProps
  extends Omit<IGameProps, 'style' | 'isWideGame' | 'index'> {
  isMobileGridView?: boolean;
  game: IGameWithPlaceholder;
  index: number;
}
