import { getThemesComponent } from '@namespace/themes';
import { DesktopMessage as DefaultDesktopMessage } from './index';

export const DesktopMessage = getThemesComponent(
  DefaultDesktopMessage,
  'DesktopMessage'
);
