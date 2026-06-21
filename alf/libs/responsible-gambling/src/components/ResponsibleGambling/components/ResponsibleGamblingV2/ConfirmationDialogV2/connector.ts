import { getThemesComponent } from '@namespace/themes';
import { ConfirmationDialogV2 as DefaultConfirmationDialog } from './ConfirmationDialogV2';

export const ConfirmationDialog = getThemesComponent(
  DefaultConfirmationDialog,
  'GamingActivityConfirmationDialog'
);
