import { getThemesComponent } from '@namespace/themes';
import { GameError as DefaultGameError } from './index';

export const GameError = getThemesComponent(DefaultGameError, 'GameError');
