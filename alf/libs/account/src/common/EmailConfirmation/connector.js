import { getThemesComponent } from '@namespace/themes';
import { EmailConfirmation as DefaultEmailConfirmation } from './EmailConfirmationEnhanced';

export const EmailConfirmation = getThemesComponent(
  DefaultEmailConfirmation,
  'EmailConfirmation'
);
