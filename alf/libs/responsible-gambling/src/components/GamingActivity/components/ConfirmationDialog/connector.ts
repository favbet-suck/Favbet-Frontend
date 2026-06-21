import { getThemesComponent } from '@namespace/themes';
import { ConfirmationDialog as DefaultConfirmationDialog } from './ConfirmationDialog';

export const ConfirmationDialog = getThemesComponent(
  DefaultConfirmationDialog,
  'GamingActivityConfirmationDialog'
);
