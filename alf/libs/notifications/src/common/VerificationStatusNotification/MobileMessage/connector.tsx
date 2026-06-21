import { getThemesComponent } from '@namespace/themes';
import { MobileMessage as DefaultMobileMessage } from './index';

export const MobileMessage = getThemesComponent(
  DefaultMobileMessage,
  'MobileMessage'
);
